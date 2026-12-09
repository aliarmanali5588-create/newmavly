import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { NorthstarCapability } from '../data/services';

export interface ServiceItemProps {
  capability: NorthstarCapability;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}

export const ServiceItem: React.FC<ServiceItemProps> = ({
  capability,
  isExpanded,
  onToggle,
  index,
}) => {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="border-b border-white/12"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="group flex w-full flex-col gap-4 py-6 text-left transition-colors duration-200 hover:bg-white/[0.025] md:flex-row md:items-center md:justify-between md:px-4"
      >
        <div className="flex items-baseline gap-5 md:w-5/12">
          <span className="t5-tabular text-xs font-semibold tracking-[0.18em] text-[#FF613F]">
            {capability.number}
          </span>
          <h3 className="t5-display text-2xl font-bold text-[#F4F2ED] transition-colors group-hover:text-[#FF8A70] sm:text-3xl">
            {capability.name}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-[#969A9E] md:w-5/12">
          {capability.summary}
        </p>

        <div className="flex items-center justify-end md:w-1/12">
          <span
            className={`inline-flex h-9 w-9 items-center justify-center border transition-colors ${
              isExpanded
                ? 'border-[#FF613F] bg-[#FF613F] text-[#111315]'
                : 'border-white/16 text-[#F4F2ED] group-hover:border-[#FF613F] group-hover:text-[#FF613F]'
            }`}
          >
            <ArrowUpRight
              className={`h-4 w-4 transition-transform duration-200 ${
                isExpanded ? 'rotate-45' : ''
              }`}
            />
          </span>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-white/8 bg-[#191C20] px-4 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7 md:col-start-2">
              <p className="text-sm leading-relaxed text-[#F4F2ED]">
                {capability.detail}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#969A9E] md:col-span-4 md:justify-end">
              {capability.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  <span>{tag}</span>
                  {idx < capability.tags.length - 1 && (
                    <span aria-hidden="true" className="text-[#FF613F]">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
