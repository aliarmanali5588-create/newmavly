import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { AETHER_LOCATION_INFO } from '../data/resortData';
import { ContactForm } from '../components/ContactForm';

export const Contact: React.FC = () => {
  return (
    <div className="bg-[#E9E1D3]">
      <section className="border-b border-[#303C32]/14 bg-[#F8F6F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#697A64]">
            Guest Relations & Travel Desk
          </p>
          <h1
            className="t7-serif mt-3 text-4xl font-normal text-[#303C32] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Reach our sanctuary concierge.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4C5048] sm:text-base">
            Write regarding private wing buyouts, rail arrival transfers, or seasonal experience schedules. Sample contact details below are strictly for demonstration.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                {AETHER_LOCATION_INFO.disclaimer}
              </p>
              <h2 className="t7-serif mt-2 text-2xl text-[#303C32]">
                {AETHER_LOCATION_INFO.propertyName}
              </h2>

              <div className="mt-6 space-y-4 text-sm text-[#4C5048]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#697A64]" />
                  <div>
                    <p className="font-medium text-[#303C32]">
                      {AETHER_LOCATION_INFO.addressLine1}
                    </p>
                    <p>{AETHER_LOCATION_INFO.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#697A64]" />
                  <span className="t7-tabular text-[#303C32]">
                    {AETHER_LOCATION_INFO.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#697A64]" />
                  <span className="break-all text-[#303C32]">
                    {AETHER_LOCATION_INFO.email}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-[#303C32]/12 pt-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#777970]">
                  Reception & Concierge Hours
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  {AETHER_LOCATION_INFO.hours.map((entry) => (
                    <div key={entry.label} className="flex justify-between gap-4">
                      <dt className="text-[#303C32]">{entry.label}</dt>
                      <dd className="t7-tabular text-[#777970]">{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
                Private Arrival Guidance
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4C5048]">
                Guests traveling by regional rail may share arrival train numbers at least 48 hours ahead for silent electric transfer greeting at Alderbrook Terminal.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
