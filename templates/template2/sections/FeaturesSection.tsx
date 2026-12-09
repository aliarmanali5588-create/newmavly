import React from 'react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { FeatureCard } from '../components/FeatureCard';
import {
  FORMAFLOW_CAPABILITIES,
  type FormaFlowPageKey,
} from '../data/formaflowData';

interface FeaturesSectionProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onNavigatePage,
}) => {
  return (
    <section
      id="capabilities"
      className="border-t border-white/10 bg-[#101114] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="CORE PLATFORM"
            title="Everything connected. Nothing overlooked."
          />
          <button
            type="button"
            onClick={() => onNavigatePage('product')}
            className="cursor-pointer self-start text-[13.5px] font-medium text-[#C4BAFF] transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF] md:self-auto"
          >
            Inspect Full Product Suite →
          </button>
        </div>

        {/* Asymmetric Bento Grid (items 01 & 06 span 2 cols on desktop so cards aren't monotonous clones) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {FORMAFLOW_CAPABILITIES.map((feature, idx) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              featured={idx === 0 || idx === 5}
              onExplore={() => onNavigatePage('product')}
            />
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
};
