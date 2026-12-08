import React from 'react';
import { WorkspaceDomainsView } from '../WorkspaceDomainsView';
import type { WorkspaceDomainDraft } from '../workspaceData';

interface DomainsPanelProps {
  domains: WorkspaceDomainDraft[];
  onAddDomainDraft: (domain: string, target: 'project' | 'account') => void;
  onRemoveDomainDraft: (id: string) => void;
}

export const DomainsPanel: React.FC<DomainsPanelProps> = (props) => {
  return <WorkspaceDomainsView {...props} />;
};
