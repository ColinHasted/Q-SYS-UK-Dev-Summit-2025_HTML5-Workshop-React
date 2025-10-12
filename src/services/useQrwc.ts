import { useContext } from 'react';
import { QrwcContext } from './QrwcProvider';

export function useQrwc() {
  return useContext(QrwcContext);
}