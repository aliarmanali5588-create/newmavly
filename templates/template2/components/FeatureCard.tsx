import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { CapabilitySpec } from '../data/formaflowData';
import {
  Activity,
  BarChart2,
  FolderKanban,
  Layers,
  MessageSquareText,
  Workflow,
} from 'lucide-react';

interface FeatureCardProps {
  feature: CapabilitySpec;
  featured?: boolean;
  onExplore?: () => void;
}

const EASE_TECH = [0.16, 1, 0.3, 1] as const;

const CapabilityIcon: React.FC<{ id: string }> = ({ id }) => {
  const cls = 'h-5 w-5';
  switch (id) {
    case 'project-management':
      return <FolderKanban className={`${cls} text-[#9A8CFF]`} strokeWidth={1.75} />;
    case 'workflow-automation':
      return <Workflow className={`${cls} text-[#76D9C7]`} strokeWidth={1.75} />;
    case 'team-collaboration':
      return <MessageSquareText className={`${cls} text-[#C4BAFF]`} strokeWidth={1.75} />;
    case 'real-time-progress':
      return <Activity className={`${cls} text-[#76D9C7]`} strokeWidth={1.75} />;
    case 'reports-analytics':
      return <BarChart2 className={`${cls} text-[#9A8CFF]`} strokeWidth={1.75} />;
    default:
      return <Layers className={`${cls} text-[#C4BAFF]`} strokeWidth={1.75} />;
  }
};

export const FeatureCard: React.FC<FeatureCardProps> = ({
  feature,
  featured = false,
  onExplore,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, ease: EASE_TECH }}
      className={`flex flex-col justify-between rounded-xl border border-white/10 bg-[#17191F] p-6 transition-colors duration-150 hover:border-[#9A8CFF]/45 ${
        featured ? 'md:col-span-2 bg-[#20232A]' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#262A32]">
            <CapabilityIcon id={feature.id} />
          </div>
          <span className="font-mono text-[11.5px] tracking-[0.12em] text-[#A2A5AE] tabular-nums">
            {feature.index}
          </span>
        </div>

        <h3 className="mt-5 t2-display text-[20px] font-semibold tracking-[-0.02em] text-[#F5F5F3]">
          {feature.title}
        </h3>

        <p className="mt-2.5 text-[14px] leading-[1.68] text-[#A2A5AE]">
          {feature.shortDesc}
        </p>

        {featured && (
          <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-3">
            {feature.highlights.map((item) => (
              <div
                key={item}
                className="text-[12.5px] leading-[1.5] text-[#F5F5F3]/85"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[12px]">
        <span className="text-[#A2A5AE]">{feature.metricLabel}</span>
        {onExplore ? (
          <button
            type="button"
            onClick={onExplore}
            className="cursor-pointer font-medium text-[#C4BAFF] transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
          >
            {feature.metricValue} →
          </button>
        ) : (
          <span className="font-medium text-[#76D9C7] tabular-nums">
            {feature.metricValue}
          </span>
        )}
      </div>
    </motion.article>
  );
};
