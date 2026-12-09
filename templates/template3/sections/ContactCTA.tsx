import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { Button } from '../components/Button';
import { TextReveal } from '../components/TextReveal';
import type { MonographPageRoute } from '../data/monographData';

interface ContactCTAProps {
  onNavigateRoute: (route: MonographPageRoute) => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({ onNavigateRoute }) => {
  return (
    <section className="border-t border-[rgba(17,17,17,0.14)] bg-[#F4F1EA] py-24 sm:py-32">
      <ResponsiveContainer>
        <div className="border border-[rgba(17,17,17,0.18)] bg-[#FBFAF7] px-6 py-16 text-center sm:px-12 sm:py-24">
          <p className="t3-eyebrow mb-4 text-[#77746D]">COMMISSION AN IDEA</p>
          <TextReveal
            as="h2"
            text="Have an idea worth exploring?"
            className="mx-auto max-w-[16ch] t3-editorial text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.0] tracking-[-0.025em] text-[#111111]"
          />
          <p className="mx-auto mt-5 max-w-[42ch] text-[15.5px] leading-[1.68] text-[#77746D]">
            Let&apos;s give your next idea a distinctive form.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="carbon"
              size="lg"
              onClick={() => onNavigateRoute('contact')}
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigateRoute('work')}
            >
              <span>View Selected Work</span>
            </Button>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
