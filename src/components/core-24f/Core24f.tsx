import React, { useState } from 'react';
import { RackScrew } from '..';
import { useQrwc } from '../../services/useQrwc';
import './Core24f.scss';

interface Core24fProps {
  className?: string;
}

const Core24f: React.FC<Core24fProps> = ({ className }) => {
  // Power LED reflects whether our QRWC provider is initialized/connected
  const { initialized: powerActive } = useQrwc();
  const [idActive, setIdActive] = useState(false);

  const handlePageClick = () => {
    console.log('Page button pressed');
  };

  const handleIdentifyClick = () => {
    console.log('Identify button pressed');
    setIdActive(!idActive);
  };

  return (
    <div 
      className={`q-sys-core-24f ${className || ''}`}
      data-rack-units="1"
    >
      <div className="q-sys-core-24f__rack-ear q-sys-core-24f__rack-ear--left">
        <RackScrew />
        <RackScrew />
      </div>
      
      <div className="q-sys-core-24f__chassis">
        <div className="q-sys-core-24f__chassis__branding">
          <img
            className="q-sys-core-24f__chassis__branding--logo"
            src="/assets/images/logo/q-sys-logo-text.svg"
            alt="Q-SYS Logo"
          />
          <span className="q-sys-core-24f__chassis__branding--model">CORE 24f</span>
          <span className="q-sys-core-24f__chassis__branding--type">PROCESSOR</span>
        </div>
        
        <div className="q-sys-core-24f__chassis__vent">
          <div className="q-sys-core-24f__chassis__vent__holes"></div>
        </div>
        
        <div className="q-sys-core-24f__chassis__lcd-screen">
          <div className="q-sys-core-24f__chassis__lcd-screen__text">
            Q-SYS<br />
            Dev Summit 2025
          </div>
          
          <div className="q-sys-core-24f__chassis__lcd-screen__controls">
            <div className="q-sys-core-24f__chassis__lcd-screen__controls__power">
              <div className={`led led--power ${powerActive ? 'active' : ''}`}></div>
              <span className="q-sys-core-24f__chassis__lcd-screen__controls__power--text">
                POWER
              </span>
            </div>
            
            <div className="q-sys-core-24f__chassis__lcd-screen__controls__menu">
              <div className="soft-button">
                <div className="soft-button__header">
                  <span className="soft-button__header--label">PAGE</span>
                  <div className="soft-button__header--connector"></div>
                </div>
                <button className="soft-button__button" onClick={handlePageClick}></button>
              </div>

              <div className="soft-button">
                <div className="soft-button__header">
                  <div className={`led led--id ${idActive ? 'active' : ''}`}></div>
                  <span className="soft-button__header--label">ID</span>
                  <div className="soft-button__header--connector"></div>
                </div>
                <button className="soft-button__button" onClick={handleIdentifyClick}></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="q-sys-core-24f__rack-ear q-sys-core-24f__rack-ear--right">
        <RackScrew />
        <RackScrew />
      </div>
    </div>
  );
};

export default Core24f;