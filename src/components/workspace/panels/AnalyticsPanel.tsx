import React from 'react';
import { WorkspaceAnalyticsView } from '../WorkspaceAnalyticsView';

interface AnalyticsPanelProps {
  onManageDomains: () => void;
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = (props) => {
  return <WorkspaceAnalyticsView {...props} />;
};
