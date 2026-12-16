# Q-SYS HTML5 Workshop - React

A sample React app that controls a Q-SYS Core from the browser. It uses [QRWC](https://github.com/qsys-sd/qrwc) (`@q-sys/qrwc`), the Q-SYS library for reading and changing the controls in a design over a WebSocket.

The app draws an equipment rack with a working pink noise panel. Move the fader or press mute in the browser and the Core changes. Change it on the Core and the browser follows.

It was written for the HTML5 workshop at the Q-SYS UK Developer Summit 2025, as a starting point for building your own Q-SYS web interfaces. It is a learning example, not a production-ready product.

## Requirements

- [Node.js](https://nodejs.org/) 22.12 or later
- Q-SYS Designer 10.5.2 or later, to open the sample design
- A Q-SYS Core that your browser can reach over the network, or Designer in emulation mode

Some familiarity with React and Q-SYS Designer will help.

## Getting started

### 1. Get the code

```bash
git clone https://github.com/ColinHasted/Q-SYS-UK-Dev-Summit-2025_HTML5-Workshop-React.git
cd Q-SYS-UK-Dev-Summit-2025_HTML5-Workshop-React
npm install
```

### 2. Run the Q-SYS design

Open `q-sys_design_files/HTML5 Sample Project.qsys` in Q-SYS Designer, then load it to your Core or emulate it.

To use your own design instead, add a pink noise generator named `Pink_Noise_Generator` and set its script access so that external clients can use it. QRWC only sees components with script access enabled.

### 3. Configure the connection

Copy the settings template:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

| Setting | Value |
| --- | --- |
| `VITE_QSYS_HOST` | IP address or hostname of the Core, or of the PC running Designer if you are emulating |
| `VITE_QSYS_API_KEY` | QRC access key. Leave empty if the Core has no access control. Keep the single quotes, and write any `$` in the key as `\$` |

The app connects over `ws://` by default. To use an encrypted connection, start the host with `wss://`. The Core then needs a certificate that your browser trusts.

> [!WARNING]
> The access key is not secret from users of the app. It is compiled into the JavaScript bundle, so anyone who can load the built app can read it. Over `ws://` it also crosses the network unencrypted. Host the app on a trusted network only, and don't publish the `dist/` folder.

### 4. Start the app

```bash
npm run dev
```

Open <http://localhost:5173>. The power LED on the Core 24f panel lights up when the app is connected.

To connect to a different Core without editing your settings, add its address to the URL, for example `http://localhost:5173/?host=192.168.1.50`. The access key is only sent to the host set in `.env.local`, so this only works for Cores without access control.

## Troubleshooting

The browser console logs each connection step and lists the components found in the design.

| Problem | What to check |
| --- | --- |
| Power LED stays off | The design is running, the Core address and access key are correct, and your browser can reach the Core |
| Power LED is on, but the pink noise panel does nothing | The component is named exactly `Pink_Noise_Generator` and has script access enabled |
| Changes to `.env.local` have no effect | Restart the dev server |

## How it works

| File | Purpose |
| --- | --- |
| `src/services/QrwcProvider.tsx` | Opens one connection and shares the Core's components with the whole app through React context. Reconnects if the connection drops, and reloads the components if the design changes |
| `src/services/useQrwc.ts` | `useQrwc` hook: connection state and all components |
| `src/services/useQrwcControl.ts` | `useQrwcComponent` and `useQrwcControl` hooks: find one component or one control by name |
| `src/components/pink-noise/PinkNoise.tsx` | Worked example: reads, follows and changes the `mute` and `level` controls |
| `src/components/core-24f/Core24f.tsx` | Uses the connection state for the power LED |

The other components only draw the rack.

## Adding your own control

Any component inside `<QrwcProvider>` (see `src/App.tsx`) can use the hooks. This example is a mute button for a gain component named `My_Gain`. Save it as `src/MuteButton.tsx`, then add `<MuteButton />` to `AppContent` in `src/App.tsx`:

```tsx
import { useEffect, useState } from 'react';
import { useQrwcControl } from './services';

export function MuteButton() {
  // null until the app is connected and the control is found
  const control = useQrwcControl('My_Gain', 'mute');
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!control) return;

    const onUpdate = (state: { Bool?: boolean }) => setMuted(state.Bool ?? false);

    onUpdate(control.state); // current value
    control.on('update', onUpdate); // later changes

    // Remove the listener, or they build up each time the app reconnects
    return () => control.removeListener('update', onUpdate);
  }, [control]);

  return (
    <button disabled={!control} onClick={() => control?.update(!muted)}>
      {muted ? 'Muted' : 'Mute'}
    </button>
  );
}
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## License

[MIT](LICENSE)
