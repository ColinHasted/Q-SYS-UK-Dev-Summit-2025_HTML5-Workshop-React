import React from 'react';
import './MixerFader.scss';

interface MixerFaderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onInput?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const MixerFader: React.FC<MixerFaderProps> = ({
  value,
  min = -100,
  max = 20,
  step = 1,
  disabled = false,
  onInput,
  className
}) => {
  // Generate scale ticks and labels
  const scalePoints = [
    { position: 0, label: '-100' },
    { position: 16.67, label: '-80' },
    { position: 33.33, label: '-60' },
    { position: 50, label: '-40' },
    { position: 66.67, label: '-20' },
    { position: 83.33, label: '0' },
    { position: 100, label: '+20' }
  ];

  const majorTicks = [0, 16.67, 33.33, 50, 66.67, 83.33, 100];
  const minorTicks = [8.33, 25, 41.67, 58.33, 75, 91.67];
  const microTicks = [4.17, 12.5, 20.83, 29.17, 37.5, 45.83, 54.17, 62.5, 70.83, 79.17, 87.5, 95.83];

  return (
    <div className={`mixer-channel ${className || ''}`}>
      <div className="mixer-channel__container">
        <div className="mixer-channel__container__scale">
          {/* Major ticks top */}
          {majorTicks.map((position, index) => (
            <div
              key={`major-top-${index}`}
              className="scale-tick scale-tick--major scale-tick--top"
              style={{ left: `${position}%` }}
            />
          ))}
          
          {/* Minor ticks top */}
          {minorTicks.map((position, index) => (
            <div
              key={`minor-top-${index}`}
              className="scale-tick scale-tick--minor scale-tick--top"
              style={{ left: `${position}%` }}
            />
          ))}
          
          {/* Micro ticks top */}
          {microTicks.map((position, index) => (
            <div
              key={`micro-top-${index}`}
              className="scale-tick scale-tick--micro scale-tick--top"
              style={{ left: `${position}%` }}
            />
          ))}

          {/* Major ticks bottom */}
          {majorTicks.map((position, index) => (
            <div
              key={`major-bottom-${index}`}
              className="scale-tick scale-tick--major scale-tick--bottom"
              style={{ left: `${position}%` }}
            />
          ))}
          
          {/* Minor ticks bottom */}
          {minorTicks.map((position, index) => (
            <div
              key={`minor-bottom-${index}`}
              className="scale-tick scale-tick--minor scale-tick--bottom"
              style={{ left: `${position}%` }}
            />
          ))}
          
          {/* Micro ticks bottom */}
          {microTicks.map((position, index) => (
            <div
              key={`micro-bottom-${index}`}
              className="scale-tick scale-tick--micro scale-tick--bottom"
              style={{ left: `${position}%` }}
            />
          ))}

          {/* Scale labels */}
          {scalePoints.map((point, index) => (
            <div
              key={`label-${index}`}
              className="scale-label"
              style={{ left: `${point.position}%` }}
            >
              {point.label}
            </div>
          ))}
        </div>

        <div className="mixer-channel__container__track">
          <input
            type="range"
            className="mixer-channel__container__track__input"
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            onChange={onInput}
          />
        </div>
      </div>
    </div>
  );
};

export default MixerFader;