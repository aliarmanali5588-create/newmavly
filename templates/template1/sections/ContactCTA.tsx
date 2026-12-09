import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import type { AtelierPageKey } from '../data/atelierData';
import { Button } from '../components/Button';

interface ContactCTAProps {
  onNavigatePage: (page: AtelierPageKey) => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({ onNavigatePage }) => {
  return (
    <section className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-28">
      <ResponsiveContainer>
        <div className="mx-auto max-w-[740px] border border-[#C1B8A9]/65 bg-[#FBFAF7] px-6 py-14 text-center sm:px-14 sm:py-20">
          <p className="t1-eyebrow mb-4">NEW COMMISSIONS</p>
          <h2 className="t1-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.1] text-[#20231F]">
            Have a space in mind?
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#20231F]/78">
            Let&apos;s discuss what is possible.
          </p>

          <div className="mt-9 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigatePage('contact')}
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Button>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
