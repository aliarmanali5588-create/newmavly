import React, { useState } from 'react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { FormaFlowPageKey } from '../data/formaflowData';

interface FooterProps {
  onNavigatePage: (page: FormaFlowPageKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage }) => {
  const [legalNotice, setLegalNotice] = useState<string | null>(null);

  return (
    <footer className="border-t border-white/10 bg-[#101114] text-[#F5F5F3]">
      <ResponsiveContainer className="py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
            >
              <svg
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="h-6 w-6 shrink-0"
              >
                <rect width="28" height="28" rx="7" fill="#20232A" stroke="#9A8CFF" strokeOpacity="0.6" />
                <path d="M8 9.5H20M8 14H16.5M8 18.5H13" stroke="#9A8CFF" strokeWidth="2" strokeLinecap="round" />
                <circle cx="19" cy="18.5" r="2" fill="#76D9C7" />
              </svg>
              <span className="t2-display text-[17px] font-semibold tracking-[-0.02em]">
                FormaFlow
              </span>
            </button>
            <p className="max-w-xs text-[13.5px] leading-[1.68] text-[#A2A5AE]">
              Bring every workflow into focus. A calm, dimensional workspace built for modern product and operations teams.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4BAFF]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A2A5AE]">
              {(
                [
                  { key: 'home', label: 'Home' },
                  { key: 'product', label: 'Product' },
                  { key: 'solutions', label: 'Solutions' },
                  { key: 'pricing', label: 'Pricing' },
                  { key: 'contact', label: 'Contact' },
                ] as const
              ).map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onNavigatePage(item.key)}
                    className="cursor-pointer transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#76D9C7]">
              Product
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A2A5AE]">
              {[
                'Project Management',
                'Workflow Automation',
                'Team Collaboration',
                'Reports & Analytics',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('product')}
                    className="cursor-pointer text-left transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4BAFF]">
              Solutions
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#A2A5AE]">
              {['Startups', 'Product Teams', 'Agencies', 'Growing Businesses'].map(
                (label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('solutions')}
                      className="cursor-pointer text-left transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                    >
                      {label}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A2A5AE]">
              Contact &amp; Legal
            </p>
            <p className="text-[13px] text-[#A2A5AE]">hello@formaflow.example</p>
            <div className="flex flex-col items-start gap-2 pt-1 text-[13px] text-[#A2A5AE]">
              {['Privacy Policy', 'Terms of Service', 'Security Overview'].map(
                (doc) => (
                  <button
                    key={doc}
                    type="button"
                    onClick={() =>
                      setLegalNotice(
                        `${doc} summary is illustrative within this template preview.`
                      )
                    }
                    className="cursor-pointer transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
                  >
                    {doc}
                  </button>
                )
              )}
            </div>
            {legalNotice && (
              <p className="text-[11.5px] leading-[1.45] text-[#76D9C7]">
                {legalNotice}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[12px] text-[#A2A5AE] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FormaFlow Software · Illustrative SaaS Template Preview</p>
          <button
            type="button"
            onClick={() => onNavigatePage('contact')}
            className="cursor-pointer text-[#C4BAFF] transition-colors hover:text-[#F5F5F3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A8CFF]"
          >
            Schedule a Product Walkthrough →
          </button>
        </div>
      </ResponsiveContainer>
    </footer>
  );
};
