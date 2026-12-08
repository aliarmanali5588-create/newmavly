import React from 'react';
import { BarChart3 } from 'lucide-react';
import { MavlyButton } from '../MavlyButton';

interface WorkspaceAnalyticsViewProps {
  onManageDomains: () => void;
}

export const WorkspaceAnalyticsView: React.FC<WorkspaceAnalyticsViewProps> = ({
  onManageDomains,
}) => {
  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#181C19]">
          Analytics
        </h1>
        <p className="mt-1 text-[14px] text-[#778078]">
          Traffic and visitor insights for this project.
        </p>
      </div>

      {/* Honest Empty State — Zero fabricated numbers or charts */}
      <section className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] px-6 py-14 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FAFAF8] text-[#576A5A]">
          <BarChart3 className="h-6 w-6" strokeWidth={1.75} />
        </span>

        <h2 className="mt-4 text-[18px] font-semibold text-[#181C19]">
          Publish your site first.
        </h2>

        <p className="mt-2 max-w-[440px] text-[13.5px] leading-[1.6] text-[#424A43]">
          Analytics information will become available after your website is
          published and receives visitor activity.
        </p>

        <div className="mt-6">
          <MavlyButton
            type="button"
            variant="primary"
            size="md"
            onClick={onManageDomains}
          >
            Manage Domains
          </MavlyButton>
        </div>
      </section>
    </div>
  );
};
