import React, { useState } from 'react';
import { NORTHSTAR_CAPABILITIES } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceItem } from '../components/ServiceItem';
import { Button } from '../components/Button';

export interface CapabilitiesSectionProps {
  onExploreServices: () => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onExploreServices,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-white/12 bg-[#191C20] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="From a first idea to a complete experience."
          />
          <Button variant="secondary" size="md" onClick={onExploreServices}>
            Full Services View
          </Button>
        </div>

        <div className="mt-12 border-t border-white/12">
          {NORTHSTAR_CAPABILITIES.map((cap, idx) => (
            <ServiceItem
              key={cap.number}
              capability={cap}
              index={idx}
              isExpanded={expandedIndex === idx}
              onToggle={() =>
                setExpandedIndex(expandedIndex === idx ? null : idx)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};
