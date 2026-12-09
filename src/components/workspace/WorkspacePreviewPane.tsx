import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { IllustrativeWebsitePreview } from './IllustrativeWebsitePreview';
import {
  type ColorPalettePreset,
  type FontPreset,
  type PreviewDevice,
  type PreviewPageId,
  type ThemePreset,
  type WorkspaceSiteSettings,
} from './workspaceData';

const easeMinimal = [0.16, 1, 0.3, 1] as const;

interface WorkspacePreviewPaneProps {
  activePage: PreviewPageId;
  onSelectPage: (page: PreviewPageId) => void;
  device: PreviewDevice;
  theme: ThemePreset;
  palette: ColorPalettePreset;
  font: FontPreset;
  siteSettings: WorkspaceSiteSettings;
  refreshCount: number;
}

export const WorkspacePreviewPane: React.FC<WorkspacePreviewPaneProps> = ({
  activePage,
  onSelectPage,
  device,
  theme,
  palette,
  font,
  siteSettings,
  refreshCount,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const getContainerMaxWidth = (): string | number => {
    if (device === 'desktop') return '100%';
    if (device === 'tablet') return 768;
    return 390;
  };

  return (
    <div
      className={`flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain ${
        device === 'desktop' ? 'bg-[#FFFFFF]' : 'bg-[var(--color-background)]'
      }`}
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                maxWidth: getContainerMaxWidth(),
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.26, ease: easeMinimal }
        }
        className={`mx-auto w-full min-w-0 min-h-full bg-[#FFFFFF] ${
          device === 'desktop'
            ? ''
            : 'border-x border-[var(--color-border)] shadow-sm'
        }`}
      >
        <IllustrativeWebsitePreview
          activePage={activePage}
          onNavigatePage={onSelectPage}
          theme={theme}
          palette={palette}
          font={font}
          siteSettings={siteSettings}
          isMobileDevice={device === 'mobile'}
          refreshVersion={refreshCount}
        />
      </motion.div>
    </div>
  );
};
