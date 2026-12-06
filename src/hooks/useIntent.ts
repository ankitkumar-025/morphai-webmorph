import { useCallback } from 'react';
import { useWorkspaceStore } from '../store/workspaceStore';
import type { IntentCategory } from '../types/intent';
import { useViewport } from './useViewport';

export function useIntent() {
  const { activeDevice } = useViewport();
  const executeCommand = useWorkspaceStore((s) => s.executeCommand);
  const pendingClarification = useWorkspaceStore((s) => s.pendingClarification);
  const dismissClarification = useWorkspaceStore((s) => s.dismissClarification);
  const morphStatus = useWorkspaceStore((s) => s.morphStatus);

  const submitObjective = useCallback(
    (command: string, forceCategory?: IntentCategory) => {
      executeCommand(command, activeDevice, forceCategory);
    },
    [executeCommand, activeDevice]
  );

  return {
    submitObjective,
    pendingClarification,
    dismissClarification,
    morphStatus,
  };
}
