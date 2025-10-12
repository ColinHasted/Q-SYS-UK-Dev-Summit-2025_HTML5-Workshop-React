
import { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Qrwc } from '@q-sys/qrwc';
import type { Component } from '@q-sys/qrwc';

// Export a reusable type for the components map so other modules can import it
export type QrwcComponents = Record<string, Component<string>>;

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
  const [components, setComponents] = useState<Record<string, Component<string>>>({});
  const reconnectDelay = 5000;

  /**
   * Setup QRWC and reconnection logic
   */
  useEffect(() => {
    const setupQrwc = async () => {
      try {
        console.log('🔄 Setting up QRWC connection...');
        
        // Get core IP from URL params or use default
        const url = new URL(window.location.href);
        const coreIP = url.searchParams.get('host') || '192.168.1.220';
        
        console.log('🌐 Connecting to Q-SYS Core at:', coreIP);
        const socket = new WebSocket(`ws://${coreIP}/qrc-public-api/v0`);
        
        const qrwc = await Qrwc.createQrwc({
          socket,
          pollingInterval: 200,
        });

        console.log('✅ QRWC connected successfully');
        console.log('🎛️ Available components:', Object.keys(qrwc.components));

        // Set up reconnection on disconnect
        qrwc.on('disconnected', (reason: string) => {
          console.log('🔌 QRWC disconnected:', reason);
          setInitialized(false);
          setComponents({});
          setTimeout(() => {
            console.log('🔄 Attempting reconnection...');
            setupQrwc();
          }, reconnectDelay);
        });

        // Store all components for flexible access
        setComponents(qrwc.components);
        setInitialized(true);

        return qrwc;
      } catch (error) {
        console.error('❌ Failed to setup QRWC:', error);
        setTimeout(() => {
          console.log('🔄 Retrying QRWC setup...');
          setupQrwc();
        }, reconnectDelay);
      }
    };

    const qrwcPromise = setupQrwc();

    return () => {
      qrwcPromise.then((qrwc) => {
        if (qrwc) {
          qrwc.close();
        }
      });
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