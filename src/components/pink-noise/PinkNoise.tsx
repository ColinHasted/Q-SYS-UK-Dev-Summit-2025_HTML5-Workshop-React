import React, { useState, useEffect } from 'react';
import { useQrwcComponent } from '../../services';
import { RackScrew } from '..';
import MixerFader from './mixer-fader/MixerFader';
import './PinkNoise.scss';

interface PinkNoiseProps {
  className?: string;
}

const PinkNoise: React.FC<PinkNoiseProps> = ({ className }) => {
  // The name of the component in the Q-SYS design to control
  const componentName = 'Pink_Noise_Generator';

  // Get the Q-SYS component (this gives us access to the controls)
  const component = useQrwcComponent(componentName);

  // State to store the current values (these automatically update the UI when changed)
  const [Mute, setMute] = useState(false);   // Is the pink noise muted?
  const [Level, setLevel] = useState(-100);  // Current volume level in dB

  // React effect: Watch for when the Pink Noise component becomes available
  // This runs when we connect to Q-SYS and the component is discovered
  useEffect(() => {
    console.log('🔄 Pink Noise - Checking for component...');

    if (!component) {
      console.log('⏳ Pink Noise - Component not available yet...');
      return;
    }

    console.log('✅ Pink Noise - Component found! Setting up controls...');

    // Event handlers for updates from Q-SYS
    const onMuteUpdate = (state: { Bool?: boolean }) => {
      setMute(state.Bool ?? false);
      console.log('🔇 Pink Noise - Mute updated from Q-SYS:', state.Bool);
    };
    const onLevelUpdate = (state: { Value?: number }) => {
      setLevel(state.Value ?? -100);
      console.log('🎚️ Pink Noise - Level updated from Q-SYS:', state.Value, 'dB');
    };

    // Setup the MUTE control
    const muteControl = component.controls['mute'];
    if (muteControl) {
      const initialMute = muteControl.state.Bool ?? false;

      // Set the initial value from Q-SYS
      setMute(initialMute);
      console.log('🔇 Pink Noise - Mute control initialized:', initialMute);

      // Register event handler for mute updates
      muteControl.on('update', onMuteUpdate);
    }

    // Setup the LEVEL control
    const levelControl = component.controls['level'];
    if (levelControl) {
      const initialLevel = levelControl.state.Value ?? -100;

      // Set the initial value from Q-SYS
      setLevel(initialLevel);
      console.log('🎚️ Pink Noise - Level control initialized:', initialLevel, 'dB');

      // Register event handler for level updates
      levelControl.on('update', onLevelUpdate);
    }

    // Remove the handlers when the component changes or disconnects, so they don't build up
    return () => {
      muteControl?.removeListener('update', onMuteUpdate);
      levelControl?.removeListener('update', onLevelUpdate);
    };
  }, [component]);

  /**
   * Called when the user moves the level fader
   */
  const onLevelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!component) return;
    
    const newLevel = parseFloat(event.target.value);
    const levelControl = component.controls['level'];

    // Send the new level to Q-SYS
    levelControl?.update(newLevel);
    console.log('🎚️ Pink Noise - Sending level to Q-SYS:', newLevel, 'dB');
  };

  /**
   * Called when the user clicks the mute button
   */
  const onMuteToggle = () => {
    if (!component) return;
    
    const newMuteState = !Mute;
    const muteControl = component.controls['mute'];

    // Send the new mute state to Q-SYS
    muteControl?.update(newMuteState);
    console.log('🔇 Pink Noise - Sending mute to Q-SYS:', newMuteState);
  };

  return (
    <div
      className={`pink-noise-panel ${className || ''}`}
      data-rack-units="1"
    >
      <div className="pink-noise-panel__rack-ear pink-noise-panel__rack-ear--left">
        <RackScrew />
        <RackScrew />
      </div>

      <div className="pink-noise-panel__chassis">
        <div className="pink-noise-panel__title-section">
          <img className="logo" src="/assets/icons/pink-noise.svg" alt="Pink Noise" />
          <div className="pink-noise-panel__title">PINK NOISE</div>
        </div>

        <div className="pink-noise-panel__fader-section">
          <div className="fader-controls">
            <div className="mute-left">
              <button
                className={`mute-button ${Mute ? 'active' : ''}`}
                onClick={onMuteToggle}

              >
                <div className="mute-led"></div>
                <span className="mute-text">MUTE</span>
              </button>
            </div>

            <MixerFader
              value={Level}
              min={-100}
              max={20}
              step={0.2}
              onInput={onLevelChange}
            />
          </div>
        </div>
      </div>

      <div className="pink-noise-panel__rack-ear pink-noise-panel__rack-ear--right">
        <RackScrew />
        <RackScrew />
      </div>
    </div>
  );
};

export default PinkNoise;