import { useState, useEffect } from 'react';
import { useQrwc } from './useQrwc';
import type { QrwcComponent, QrwcControl } from './qrwc-types';

/**
 * Simple hook to access a Q-SYS component
 * Returns the component object when available, null otherwise
 */
export function useQrwcComponent(componentName: string) {
  const { initialized, components } = useQrwc();
  const [component, setComponent] = useState<QrwcComponent | null>(null);

  useEffect(() => {
    if (!initialized) {
      setComponent(null);
      return;
    }

    const foundComponent = components[componentName];
    if (foundComponent) {
      console.log(`✅ Found component: ${componentName}`);
      console.log(`🎛️ Available controls:`, Object.keys(foundComponent.controls));
      setComponent(foundComponent);
    } else {
      console.log(`❌ Component ${componentName} not found`);
      console.log(`🔍 Available components:`, Object.keys(components));
      setComponent(null);
    }
  }, [componentName, initialized, components]);

  return component;
}

/**
 * Hook to access a specific control within a component
 */
export function useQrwcControl(componentName: string, controlName: string): QrwcControl | null {
  const component = useQrwcComponent(componentName);
  const [control, setControl] = useState<QrwcControl | null>(null);

  useEffect(() => {
    if (!component) {
      setControl(null);
      return;
    }

    const foundControl = component.controls[controlName];
    if (foundControl) {
      console.log(`✅ Found control: ${componentName}.${controlName}`);
      setControl(foundControl);
    } else {
      console.log(`❌ Control ${controlName} not found in component ${componentName}`);
      console.log(`🔍 Available controls:`, Object.keys(component.controls));
      setControl(null);
    }
  }, [component, componentName, controlName]);

  return control;
}