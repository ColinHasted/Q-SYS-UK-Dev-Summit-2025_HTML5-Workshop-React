
import { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Qrwc } from '@q-sys/qrwc';
import type { QrwcComponent } from './qrwc-types';

// Export a reusable type for the components map so other modules can import it
export type QrwcComponents = Readonly<Record<string, QrwcComponent | undefined>>;

// How long to wait before trying to connect again
const RECONNECT_DELAY = 5_000;

// How long to wait for each reply from the Core. QRWC sends one request per control at
// startup, so large designs need longer than the library's default of 5 seconds.
const REQUEST_TIMEOUT = 30_000;

interface QrwcContextValue {
  initialized: boolean;
  components: QrwcComponents;
}

const QrwcContext = createContext<QrwcContextValue>({
  initialized: false,
  // provide a safe default and assert the empty object as the typed map
  components: {} as QrwcComponents,
});

// Export context for use in separate hook file
export { QrwcContext };

interface QrwcProviderProps {
  children: ReactNode;
}

function QrwcProvider({ children }: QrwcProviderProps) {
  const [initialized, setInitialized] = useState(false);
  const [components, setComponents] = useState<QrwcComponents>({});

  /**
   * Connect to the Core. QRWC owns the WebSocket: it keeps trying until the Core is
   * available, and reconnects by itself if the connection drops.
   */
  useEffect(() => {
    // The Core address and access key are set in .env.local (see .env.example)
    // Use the `host` query parameter in the URL to override the address
    const defaultHost = import.meta.env.VITE_QSYS_HOST;
    const host = new URL(window.location.href).searchParams.get('host') || defaultHost;

    if (!host) {
      console.error('❌ No Core address. Copy .env.example to .env.local and set VITE_QSYS_HOST.');
      return;
    }

    // Never send the key to another host, or a crafted ?host= link could steal it
    const apiKey = host === defaultHost ? import.meta.env.VITE_QSYS_API_KEY : undefined;

    let qrwc: Qrwc | undefined;
    let timer: ReturnType<typeof setTimeout>;
    let unmounted = false;

    const connect = async () => {
      console.log('🌐 Connecting to Q-SYS Core at:', host);

      const instance = await Qrwc.createQrwc({
        // QRWC uses wss:// by default, but browsers reject the Core's self-signed certificate
        host: /^wss?:\/\//i.test(host) ? host : `ws://${host}`,
        apiKey: apiKey || undefined,
        pollingInterval: 200,
        timeout: REQUEST_TIMEOUT,
        // Keep trying until the Core is available
        reconnect: { maxAttempts: Infinity, delay: RECONNECT_DELAY },
        // Print any problems that QRWC reports
        logger: {
          error: (...args: unknown[]) => console.error('❌ QRWC:', ...args),
          warn: (...args: unknown[]) => console.warn('⚠️ QRWC:', ...args),
        },
      });

      // The provider was removed while we were connecting
      if (unmounted) {
        instance?.close();
        return;
      }

      // createQrwc returns undefined if it fails (for example, if the access key is wrong)
      if (!instance) {
        console.error('❌ QRWC failed to connect. Check the Core address and access key.');
        timer = setTimeout(connect, RECONNECT_DELAY);
        return;
      }

      console.log('✅ QRWC connected successfully');
      console.log('🎛️ Available components:', Object.keys(instance.components));

      // QRWC only reads the component list once, so start again if a different design is loaded
      const designCode = instance.engineStatus.DesignCode;
      let connected = true;

      const restart = () => {
        console.log('🔄 Q-SYS design changed, reloading components...');
        connected = false;
        instance.close();
        qrwc = undefined;
        setInitialized(false);
        setComponents({});
        connect();
      };

      instance.on('disconnected', (reason) => {
        console.log('🔌 QRWC disconnected, reconnecting:', reason);
        connected = false;
        setInitialized(false);
      });

      instance.on('reconnected', () => {
        const status = instance.engineStatus;

        // The connection can drop again while QRWC is still reconnecting
        if (status.State === 'Disconnected') return;

        if (status.DesignCode !== designCode) {
          restart();
          return;
        }
        console.log('✅ QRWC reconnected');
        connected = true;
        setInitialized(true);
      });

      // A different design can also be loaded without the connection dropping
      instance.on('engineStatus', (status) => {
        if (connected && status.DesignCode && status.DesignCode !== designCode) restart();
      });

      // Store all components for flexible access
      qrwc = instance;
      setComponents(instance.components);
      setInitialized(true);
    };

    // Start on the next tick: in development, StrictMode mounts, unmounts and mounts again
    // straight away, and this way only the second mount opens a connection
    timer = setTimeout(connect, 0);

    return () => {
      unmounted = true;
      clearTimeout(timer);
      qrwc?.close();
    };
  }, []);

  return (
    <QrwcContext.Provider
      value={{
        initialized,
        components,
      }}
    >
      {children}
    </QrwcContext.Provider>
  );
}

export { QrwcProvider };