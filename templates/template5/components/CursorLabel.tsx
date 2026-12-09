import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface CursorLabelProps {
  label: string;
  visible?: boolean;
}

export const CursorLabel: React.FC<CursorLabelProps> = ({
  label,
  visible = false,
}) => {
  return (
    <span
      className={`pointer-events-none inline-flex items-center gap-1.5 border border-[#FF613F]/70 bg-[#111315]/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F4F2ED] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
      }`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF613F]" />
    </span>
  );
};
