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
    <article className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors duration-150 hover:border-[var(--color-accent)]/40">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[13px] font-medium text-[var(--color-text-secondary)]">{label}</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-divider)] bg-[var(--color-surface-subtle)] text-[var(--color-accent)]">
          <Icon className="h-4 w-4" strokeWidth={1.85} />
        </span>
      </div>

      <div className="mt-3">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--color-text-primary)] tabular-nums">
            {value}
          </span>
          {delta && (
            <span
              className={`text-[12px] font-medium tabular-nums ${
                deltaPositive ? 'text-[var(--color-accent)]' : 'text-[var(--color-warning)]'
              }`}
            >
              {delta}
            </span>
          )}
        </div>

        {secondaryValue && (
          <p className="mt-1 text-[13.5px] font-medium text-[var(--color-text-secondary)] tabular-nums">
            {secondaryValue}
          </p>
        )}

        <p className="mt-1.5 text-[12px] text-[var(--color-text-muted)]">{helperText}</p>
      </div>
    </article>
  );
};
