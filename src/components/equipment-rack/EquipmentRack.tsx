import React from 'react';
import RackRails from './rack-rails/RackRails';
import './EquipmentRack.scss';

interface EquipmentRackProps {
  units?: number;
  children?: React.ReactNode;
  className?: string;
}

const EquipmentRack: React.FC<EquipmentRackProps> = ({ 
  units = 24, 
  children, 
  className 
}) => {
  return (
    <div 
      className={`equipment-rack ${className || ''}`}
      style={{ '--units': units } as React.CSSProperties}
    >
      <div className="equipment-rack__side-panel equipment-rack__side-panel--top">
        <div className="equipment-rack__badge">
          <img className="equipment-rack__badge__logo" src="/assets/images/logo/q-sys-logo.svg" alt="Q-SYS Logo" />
        </div>
      </div>
      
      <div className="equipment-rack__side-panel equipment-rack__side-panel--left"></div>
      <div className="equipment-rack__side-panel equipment-rack__side-panel--right"></div>
      <div className="equipment-rack__side-panel equipment-rack__side-panel--bottom"></div>

      <div className="equipment-rack__bay">
        <RackRails units={units} side="left" />
        <RackRails units={units} side="right" />
        <div className="equipment-rack__bay--equipment bay">
          {children}
        </div>
      </div>
    </div>
  );
};

export default EquipmentRack;