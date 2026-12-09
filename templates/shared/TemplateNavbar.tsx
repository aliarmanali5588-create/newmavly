import React from 'react';

export interface TemplateNavbarProps {
  brand: React.ReactNode;
  navItems: Array<{ label: string; id: string }>;
  activePage?: string;
  onSelectPage?: (id: string) => void;
  rightSlot?: React.ReactNode;
  className?: string;
  linkClassName?: string;
  activeLinkClassName?: string;
}

export const TemplateNavbar: React.FC<TemplateNavbarProps> = ({
  brand,
  navItems,
  activePage,
  onSelectPage,
  rightSlot,
  className = '',
  linkClassName = '',
  activeLinkClassName = '',
}) => {
  return (
    <header className={className}>
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="shrink-0">{brand}</div>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage?.(item.id)}
                className={`cursor-pointer transition-colors ${linkClassName} ${
                  isActive ? activeLinkClassName : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </header>
  );
};
