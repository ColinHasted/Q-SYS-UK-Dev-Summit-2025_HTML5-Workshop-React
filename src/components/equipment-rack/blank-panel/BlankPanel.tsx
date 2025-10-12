import React from 'react';
import { RackScrew } from '../..';
import './BlankPanel.scss';

interface BlankPanelProps {
  className?: string;
}

const BlankPanel: React.FC<BlankPanelProps> = ({ className }) => {
  return (
    <div 
      className={`blank-panel ${className || ''}`}
      data-rack-units="1"
    >
      <div className="blank-panel__rack-ear blank-panel__rack-ear--left">
        <RackScrew />
        <RackScrew />
      </div>

      <div className="blank-panel__chassis">
        <div className="logo-panel">
          <img className="qsys-logo" src="/assets/images/logo/q-sys-logo.svg" alt="Q-SYS" />
        </div>
      </div>

      <div className="blank-panel__rack-ear blank-panel__rack-ear--right">
        <RackScrew />
        <RackScrew />
      </div>
    </div>
  );
};

export default BlankPanel;