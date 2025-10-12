import React from 'react';
import './RackRails.scss';

interface RackRailsProps {
  units: number;
  side: 'left' | 'right';
  className?: string;
}

const RackRails: React.FC<RackRailsProps> = ({ units, side, className }) => {
  // Create array for the rack units
  const ruArray = React.useMemo(() => 
    Array.from({ length: Math.max(0, Math.floor(units)) }), 
    [units]
  );

  return (
    <div 
      className={`rack-rail ${side === 'left' ? 'rack-rail--left' : 'rack-rail--right'} ${className || ''}`}
      data-side={side}
      style={{ '--units': units } as React.CSSProperties}
    >
      {ruArray.map((_, index) => (
        <div key={index} className="rack-rail__unit">
          <i></i><i></i><i></i>
        </div>
      ))}
    </div>
  );
};

export default RackRails;