import React from 'react';
import eveningOilImg from '../../../src/assets/images/maison_night_oil_1796800162340.jpg';
import cloudCreamImg from '../../../src/assets/images/maison_cloud_cream_1796800163851.jpg';
import { Button } from '../components/Button';
import { ImageReveal } from '../components/ImageReveal';

export interface EditorialCampaignProps {
  onOpenProduct: (slug: string) => void;
}

export const EditorialCampaign: React.FC<EditorialCampaignProps> = ({
  onOpenProduct,
}) => {
  return (
    <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
              06 · Seasonal Campaign
            </p>
            <h2 className="t4-serif mt-3 text-3xl leading-[1.08] font-normal text-[#30251F] sm:text-4xl lg:text-[2.75rem]">
              Quiet architecture for evening stillness.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#554B43] sm:text-[15px]">
              Inspired by shadowed limestone baths and warm linen towels, the Dusk Edit brings together cold-pressed Rosehip Elixir and our cool frosted Cloud Barrier Cream for winter skin recovery.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenProduct('night-ritual-oil')}
              >
                Inspect Night Ritual Oil
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => onOpenProduct('cloud-barrier-cream')}
              >
                Cloud Barrier Cream
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <ImageReveal
              src={eveningOilImg}
              alt="Night Ritual Oil amber apothecary vessel on dark travertine"
              aspectClass="aspect-[4/3]"
              caption="No. 04 — Night Ritual Oil"
            />
            <ImageReveal
              src={cloudCreamImg}
              alt="Cloud Barrier Cream frosted sage jar atop limestone blocks"
              aspectClass="aspect-[4/3]"
              caption="No. 05 — Cloud Barrier Cream"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
