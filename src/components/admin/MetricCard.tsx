import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  helperText: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  secondaryValue?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  delta,
  deltaPositive = true,
  helperText,
  icon: Icon,
  secondaryValue,
}) => {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[rgba(24,28,25,0.10)] bg-[#FFFFFF] p-5 transition-colors duration-150 hover:border-[#576A5A]/40">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[13px] font-medium text-[#424A43]">{label}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] text-[#576A5A]">
          <Icon className="h-4 w-4" strokeWidth={1.85} />
        </span>
      </div>

      <div className="mt-3">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#181C19] tabular-nums">
            {value}
          </span>
          {delta && (
            <span
              className={`text-[12px] font-medium tabular-nums ${
                deltaPositive ? 'text-[#576A5A]' : 'text-[#B45309]'
              }`}
            >
              {delta}
            </span>
          )}
        </div>

        {secondaryValue && (
          <p className="mt-1 text-[13.5px] font-medium text-[#424A43] tabular-nums">
            {secondaryValue}
          </p>
        )}

        <p className="mt-1.5 text-[12px] text-[#778078]">{helperText}</p>
      </div>
    </article>
  );
};
