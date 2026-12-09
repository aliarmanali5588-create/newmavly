import React from 'react';

export interface TemplateFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const TemplateFooter: React.FC<TemplateFooterProps> = ({
  children,
  className = '',
}) => {
  return <footer className={className}>{children}</footer>;
};
