import React from 'react';
import { CommandBar } from '../components/command/CommandBar';
import { HackathonDemoBar } from '../components/command/HackathonDemoBar';
import { AdaptiveWorkspace } from '../components/dashboard/AdaptiveWorkspace';
import { CompareInterfaceModal } from '../components/dashboard/CompareInterfaceModal';
import { WhyLayoutPanel } from '../components/dashboard/WhyLayoutPanel';
import { FeedbackBar } from '../components/feedback/FeedbackBar';
import { DynamicTaskNav } from '../components/navigation/DynamicTaskNav';
import { WorkflowStepper } from '../components/workflow/WorkflowStepper';

interface DashboardProps {
  commandFocusSignal: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ commandFocusSignal }) => {
  return (
    <div className="space-y-4">
      <HackathonDemoBar />
      <CommandBar focusSignal={commandFocusSignal} />
      <WhyLayoutPanel />
      <DynamicTaskNav />
      <WorkflowStepper />
      <AdaptiveWorkspace />
      <FeedbackBar />
      <CompareInterfaceModal />
    </div>
  );
};
