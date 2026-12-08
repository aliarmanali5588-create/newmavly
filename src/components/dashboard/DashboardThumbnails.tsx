import React from 'react';
import architectureStudioImg from '../../assets/images/architecture_studio_pavilion_1796755013032.jpg';
import botanicalSkincareImg from '../../assets/images/botanical_skincare_bottles_1796755012323.jpg';
import type { TemplateKind } from './dashboardData';

interface ThumbnailProps {
  kind: TemplateKind;
  title?: string;
}

export const WebsiteMiniatureThumbnail: React.FC<ThumbnailProps> = ({
  kind,
  title,
}) => {
  switch (kind) {
    case 'ecommerce':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAFAF8] p-3">
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-1.5 text-[9.5px]">
            <span className="font-semibold tracking-[-0.01em] text-[#181C19]">
              {title || 'Atelier Nord'}
            </span>
            <span className="font-medium text-[#576A5A] tabular-nums">
              Bag (02)
            </span>
          </div>
          <div className="mt-2 grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-2.5">
            <div className="h-full max-h-[82px] overflow-hidden rounded-md border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/35">
              <img
                src={botanicalSkincareImg}
                alt="Botanical storefront preview"
                referrerPolicy="no-referrer"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="space-y-1.5">
              <span className="block text-[8px] font-medium tracking-[0.06em] uppercase text-[#576A5A]">
                Edition 08
              </span>
              <p className="text-[10.5px] font-semibold leading-tight text-[#181C19]">
                Barrier Renewal Set
              </p>
              <span className="inline-block rounded bg-[#576A5A] px-2 py-0.5 text-[8px] font-medium text-[#FFFFFF]">
                Add to bag
              </span>
            </div>
          </div>
        </div>
      );

    case 'saas':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FFFFFF] p-3">
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-1.5 text-[9.5px]">
            <span className="font-semibold text-[#181C19]">
              {title || 'Planflow'}
            </span>
            <span className="rounded bg-[#181C19] px-1.5 py-0.5 text-[8px] font-medium text-[#FFFFFF]">
              Start free
            </span>
          </div>
          <div className="mt-2 flex-1 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10.5px] font-semibold leading-tight text-[#181C19]">
                Clarity for every release cycle.
              </p>
              <span className="shrink-0 text-[9px] font-medium text-[#576A5A] tabular-nums">
                84%
              </span>
            </div>
            <div className="rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FAFAF8] p-2">
              <div className="grid grid-cols-3 gap-1.5 text-[8px] tabular-nums">
                <div className="rounded border border-[rgba(24,28,25,0.07)] bg-[#FFFFFF] p-1.5">
                  <span className="block text-[#778078]">Tasks</span>
                  <span className="font-semibold text-[#181C19]">38</span>
                </div>
                <div className="rounded border border-[#576A5A]/25 bg-[#DEE5DD]/55 p-1.5">
                  <span className="block text-[#576A5A]">Cycle</span>
                  <span className="font-semibold text-[#181C19]">Q4</span>
                </div>
                <div className="rounded border border-[rgba(24,28,25,0.07)] bg-[#FFFFFF] p-1.5">
                  <span className="block text-[#778078]">Status</span>
                  <span className="font-semibold text-[#576A5A]">On track</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'portfolio':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FFFFFF] p-3">
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-1.5 text-[9.5px]">
            <span className="font-semibold tracking-[0.03em] uppercase text-[#181C19]">
              {title || 'Studio Horizon'}
            </span>
            <span className="text-[8.5px] text-[#778078]">Works (12)</span>
          </div>
          <div className="mt-2 grid flex-1 grid-cols-[1fr_1.15fr] items-center gap-2.5">
            <div className="space-y-1.5">
              <span className="block text-[8px] font-medium uppercase tracking-[0.06em] text-[#576A5A]">
                Zurich
              </span>
              <p className="text-[10.5px] font-semibold leading-tight text-[#181C19]">
                Spaces shaped by daylight.
              </p>
              <span className="block text-[8.5px] text-[#778078]">
                Monograph 04
              </span>
            </div>
            <div className="h-full max-h-[82px] overflow-hidden rounded-md border border-[rgba(24,28,25,0.08)] bg-[#DEE5DD]/35">
              <img
                src={architectureStudioImg}
                alt="Architectural portfolio preview"
                referrerPolicy="no-referrer"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      );

    case 'restaurant':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAFAF8] p-3">
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-1.5 text-[9.5px]">
            <span className="font-semibold tracking-[0.02em] text-[#181C19]">
              {title || 'Osteria Verde'}
            </span>
            <span className="text-[8.5px] font-medium text-[#576A5A]">
              Reserve
            </span>
          </div>
          <div className="mt-2 flex-1 rounded-md border border-[rgba(24,28,25,0.08)] bg-[#FFFFFF] p-2.5">
            <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.06em] text-[#778078]">
              <span>Autumn Menu</span>
              <span className="text-[#576A5A]">18:00 – 23:00</span>
            </div>
            <div className="mt-2 space-y-1.5 text-[9px]">
              <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.06)] pb-1">
                <span className="font-medium text-[#181C19]">
                  Charred Fennel &amp; Citrus
                </span>
                <span className="text-[#778078] tabular-nums">$18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#181C19]">
                  Handmade Tagliolini
                </span>
                <span className="text-[#778078] tabular-nums">$28</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'agency':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#181C19] p-3 text-[#FAFAF8]">
          <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-1.5 text-[9.5px]">
            <span className="font-semibold tracking-[-0.01em]">
              {title || 'Forma Studio'}
            </span>
            <span className="text-[8.5px] text-[#DEE5DD]">Selected Work</span>
          </div>
          <div className="mt-2 flex flex-1 flex-col justify-between">
            <p className="text-[11px] font-semibold leading-snug text-[#FFFFFF]">
              Digital systems &amp; architectural identity.
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[8.5px]">
              <div className="rounded border border-[#FFFFFF]/12 bg-[#FFFFFF]/6 px-2 py-1.5">
                <span className="block text-[#DEE5DD]">01</span>
                <span className="font-medium text-[#FFFFFF]">Brand Systems</span>
              </div>
              <div className="rounded border border-[#576A5A]/55 bg-[#576A5A]/30 px-2 py-1.5">
                <span className="block text-[#DEE5DD]">02</span>
                <span className="font-medium text-[#FFFFFF]">Web Platforms</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'business':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FFFFFF] p-3">
          <div className="flex items-center justify-between border-b border-[rgba(24,28,25,0.08)] pb-1.5 text-[9.5px]">
            <span className="font-semibold text-[#181C19]">
              {title || 'Kestrel Advisory'}
            </span>
            <span className="text-[8.5px] text-[#576A5A]">Practice</span>
          </div>
          <div className="mt-2 flex flex-1 flex-col justify-between">
            <div>
              <span className="text-[8px] font-medium uppercase tracking-[0.06em] text-[#576A5A]">
                Advisory &amp; Strategy
              </span>
              <p className="mt-0.5 text-[10.5px] font-semibold leading-snug text-[#181C19]">
                Measured counsel for growing organizations.
              </p>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[rgba(24,28,25,0.08)] pt-2 text-[8.5px]">
              <div>
                <span className="block text-[#778078]">Offices</span>
                <span className="font-medium text-[#181C19]">London · NYC</span>
              </div>
              <div>
                <span className="block text-[#778078]">Inquiries</span>
                <span className="font-medium text-[#576A5A]">Schedule call</span>
              </div>
            </div>
          </div>
        </div>
      );
  }
};
