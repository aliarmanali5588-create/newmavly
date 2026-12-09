import React from 'react';

export interface TemplateLayoutProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const TemplateLayout: React.FC<TemplateLayoutProps> = ({
  children,
  className = '',
  style,
}) => {
  return (
    <div
      className={`min-h-full w-full overflow-x-clip antialiased ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};
