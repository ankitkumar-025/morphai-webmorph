import { useEffect, useState } from 'react';
import { usePreferenceStore } from '../store/preferenceStore';
import type { DeviceType } from '../types/widget';

function detectDeviceFromWidth(width: number): DeviceType {
  if (width < 768) return 'mobile';
  if (width < 1180) return 'tablet';
  return 'desktop';
}

export function useViewport() {
  const [windowWidth, setWindowWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const previewDeviceMode = usePreferenceStore((s) => s.previewDeviceMode);
  const setPreviewDeviceMode = usePreferenceStore((s) => s.setPreviewDeviceMode);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const detectedDevice = detectDeviceFromWidth(windowWidth);
  const activeDevice: DeviceType =
    previewDeviceMode === 'auto' ? detectedDevice : previewDeviceMode;

  return {
    windowWidth,
    detectedDevice,
    activeDevice,
    previewDeviceMode,
    setPreviewDeviceMode,
  };
}
