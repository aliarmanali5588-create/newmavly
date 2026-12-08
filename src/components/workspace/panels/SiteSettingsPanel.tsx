import React from 'react';
import { WorkspaceSiteSettingsView } from '../WorkspaceSiteSettingsView';
import type { WorkspaceSiteSettings } from '../workspaceData';

interface SiteSettingsPanelProps {
  siteSettings: WorkspaceSiteSettings;
  onSaveSettings: (next: WorkspaceSiteSettings) => void;
}

export const SiteSettingsPanel: React.FC<SiteSettingsPanelProps> = (props) => {
  return <WorkspaceSiteSettingsView {...props} />;
};
