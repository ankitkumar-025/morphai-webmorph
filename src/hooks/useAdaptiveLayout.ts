import { useEffect } from 'react';
import { usePreferenceStore } from '../store/preferenceStore';
import { useWorkspaceStore } from '../store/workspaceStore';
import { useViewport } from './useViewport';

export function useAdaptiveLayout() {
  const { activeDevice, previewDeviceMode } = useViewport();
  const preferences = usePreferenceStore((s) => s.preferences);
  const accessibility = usePreferenceStore((s) => s.accessibility);

  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);
  const rebuildCurrentLayout = useWorkspaceStore((s) => s.rebuildCurrentLayout);

  useEffect(() => {
    rebuildCurrentLayout(activeDevice);
  }, [activeDevice, previewDeviceMode, preferences, accessibility, rebuildCurrentLayout]);

  return {
    workspace: currentWorkspace,
    activeDevice,
  };
}
