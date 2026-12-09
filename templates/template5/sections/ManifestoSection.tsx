import React from 'react';
import { TextReveal } from '../components/TextReveal';

export const ManifestoSection: React.FC = () => {
  return (
    <section className="border-b border-[#111315]/12 bg-[#F3F1EB] py-20 text-[#181A1C] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5A5E63]">
          <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
          <span>CREATIVE MANIFESTO</span>
        </p>

        <h2 className="t5-display mt-6 text-4xl leading-[0.95] font-extrabold tracking-[-0.03em] text-[#181A1C] sm:text-6xl lg:text-[5.25rem]">
          <TextReveal delay={0.04}>GOOD WORK</TextReveal>
          <TextReveal delay={0.1}>SHOULD FEEL</TextReveal>
          <TextReveal delay={0.16}>
            LIKE <span className="text-[#FF613F]">SOMETHING.</span>
          </TextReveal>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#111315]/15 pt-8 lg:grid-cols-12">
          <p className="text-base leading-relaxed text-[#2D3136] lg:col-span-6 lg:text-lg">
            We believe the strongest creative work combines clarity, conviction and an unmistakable point of view.
          </p>
          <p className="text-sm leading-relaxed text-[#5A5E63] lg:col-span-5 lg:col-start-8">
            Safe work disappears between scrolling thumbs. Intentional typography, sharp negative space, and honest motion stay memorable long after the tab closes.
          </p>
        </div>
      </div>
    </section>
  );
};
