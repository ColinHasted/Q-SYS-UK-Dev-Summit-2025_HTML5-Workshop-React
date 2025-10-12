import React from 'react';
import { RackScrew } from '../..';
import './VentPlate.scss';

interface VentPlateProps {
  units?: number;
  className?: string;
}

const VentPlate: React.FC<VentPlateProps> = ({ units = 1, className }) => {
  const columns = Array(12).fill(null); // 12 columns
  const vents = Array(5).fill(null);    // 5 vents per column

  return (
    <div 
      className={`vent-plate ${className || ''}`}
      data-rack-units={units}
      role="img" 
      aria-label="1U vent panel"
    >
      <div className="vent-plate__rack-ear vent-plate__rack-ear--left">
        <RackScrew />
        <RackScrew />
      </div>
      
      <div className="vent-plate__slats">
        {columns.map((_, colIndex) => (
          <div key={colIndex} className="vent-plate__slats__column">
            {vents.map((_, ventIndex) => (
              <span key={ventIndex} className="vent-plate__slats__vent"></span>
            ))}
          </div>
        ))}
      </div>
      
      <div className="vent-plate__rack-ear vent-plate__rack-ear--right">
        <RackScrew />
        <RackScrew />
      </div>
    </div>
  );
};

export default VentPlate;