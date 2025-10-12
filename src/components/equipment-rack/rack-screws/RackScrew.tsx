import React from 'react';
import './RackScrew.scss';

interface RackScrewProps {
  className?: string;
}

const RackScrew: React.FC<RackScrewProps> = ({ className }) => {
  // Random rotation between 0-90 degrees (like in Angular version)
  const rotation = React.useMemo(() => Math.random() * 90, []);

  return (
    <div className={`rack-screw ${className || ''}`}>
      <div className="screw-head">
        <div 
          className="screw-cross" 
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className="star"></div>
        </div>
      </div>
    </div>
  );
};

export default RackScrew;