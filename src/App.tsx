import { EquipmentRack } from './components';
import { QrwcProvider } from './services';
import { PinkNoise, VentPlate, BlankPanel, Core24f } from './components';
import './App.scss';

function AppContent() {
  return (
    <div className="page">
      <div className="app">
        <div className="app__header">
          <img 
            className="app__header--logo" 
            src="/assets/images/logo/q-sys-logo.svg" 
            alt="Q-SYS Logo" 
          />
    <span>|</span> HTML5 Workshop
        </div>
        
        <EquipmentRack units={6}>
          <VentPlate />
          <Core24f />
          <VentPlate />
          <PinkNoise />
          <div id="gap"></div>
          <BlankPanel />
        </EquipmentRack>
      </div>
    </div>
  );
}

function App() {
  return (
    <QrwcProvider>
      <AppContent />
    </QrwcProvider>
  );
}

export default App;
