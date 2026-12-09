import React from 'react';
import {
  MERIDIAN_CONTACT_INFO,
  MERIDIAN_OFFICE_MAP_SVG,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { ContactForm } from '../components/ContactForm';

export interface ContactProps {
  onNavigateHome: () => void;
  onConsult: () => void;
}

export const Contact: React.FC<ContactProps> = ({
  onNavigateHome,
  onConsult,
}) => {
  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Contact' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Office &amp; Inquiries
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Connect with Meridian Partners.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#747F89]">
                {MERIDIAN_CONTACT_INFO.disclaimer}. Inquiries validate on the client and do not transmit externally.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-[#172B3A]/14 bg-[#F7F7F3] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                  Advisory Headquarters (Sample)
                </p>
                <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                  {MERIDIAN_CONTACT_INFO.firmName}
                </h2>
                <p className="mt-3 text-sm text-[#172B3A]">
                  {MERIDIAN_CONTACT_INFO.addressLine1}
                </p>
                <p className="text-sm text-[#54606A]">
                  {MERIDIAN_CONTACT_INFO.addressLine2}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#172B3A]/12 pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#747F89]">Telephone</dt>
                    <dd className="t8-tabular font-medium text-[#172B3A]">
                      {MERIDIAN_CONTACT_INFO.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#747F89]">Advisory Desk</dt>
                    <dd className="font-medium text-[#172B3A]">
                      {MERIDIAN_CONTACT_INFO.email}
                    </dd>
                  </div>
                  {MERIDIAN_CONTACT_INFO.hours.map((item) => (
                    <div key={item.label} className="flex justify-between gap-4">
                      <dt className="text-[#747F89]">{item.label}</dt>
                      <dd className="t8-tabular font-medium text-[#172B3A]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 border-t border-[#172B3A]/12 pt-5">
                  <p className="text-xs leading-relaxed text-[#54606A]">
                    Need structured scoping for a specific practice or industry initiative?
                  </p>
                  <Button
                    variant="navy"
                    size="md"
                    className="mt-3"
                    onClick={onConsult}
                  >
                    Open Consultation Form
                  </Button>
                </div>
              </div>

              <div className="border border-[#172B3A]/14 bg-[#F7F7F3] p-4">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#747F89]">
                  District Location Map (Illustrative SVG)
                </p>
                <img
                  src={MERIDIAN_OFFICE_MAP_SVG}
                  alt="Illustrative architectural district map showing sample Harbor Exchange office"
                  className="w-full border border-[#172B3A]/10 bg-[#FFFFFF]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
