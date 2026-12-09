import React from 'react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  light = false,
}) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs ${
          light ? 'text-[#E5E8EB]/75' : 'text-[#747F89]'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {item.onClick && !isLast ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`cursor-pointer transition-colors ${
                    light ? 'hover:text-[#FFFFFF]' : 'hover:text-[#172B3A]'
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={
                    isLast
                      ? light
                        ? 'font-medium text-[#FFFFFF]'
                        : 'font-medium text-[#172B3A]'
                      : ''
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
