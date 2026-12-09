import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  MERIDIAN_SERVICES,
  type ServiceSlug,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface ServiceDetailProps {
  serviceSlug: ServiceSlug;
  onNavigateHome: () => void;
  onBackToServices: () => void;
  onOpenService: (slug: ServiceSlug) => void;
  onRequestServiceConsultation: (serviceName: string) => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({
  serviceSlug,
  onNavigateHome,
  onBackToServices,
  onOpenService,
  onRequestServiceConsultation,
}) => {
  const service =
    MERIDIAN_SERVICES.find((item) => item.slug === serviceSlug) ??
    MERIDIAN_SERVICES[0];

  const siblingServices = MERIDIAN_SERVICES.filter(
    (item) => item.slug !== service.slug
  ).slice(0, 3);

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Services', onClick: onBackToServices },
              { label: service.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="t8-tabular font-semibold tracking-[0.16em] text-[#5276D8]">
                  Practice {service.number}
                </span>
                <span aria-hidden="true" className="text-[#747F89]">
                  ·
                </span>
                <span className="text-[#747F89]">{service.engagementModel}</span>
              </div>

              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.08] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {service.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#54606A]">
                {service.introduction}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onRequestServiceConsultation(service.name)}
                >
                  Request {service.name} Consultation
                </Button>
                <Button variant="secondary" size="lg" onClick={onBackToServices}>
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Advisory Services</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#172B3A]/12 bg-[#FFFFFF] p-3">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E8EB]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge, Scope & Outcomes */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="border-t border-[#172B3A]/20 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Executive Context
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                Common Business Challenge
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#54606A]">
                {service.challenge}
              </p>
            </div>

            <div className="border-t border-[#172B3A]/20 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Engagement Scope
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                What This Practice Covers
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#172B3A]">
                {service.coverage.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#5276D8]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#172B3A]/20 pt-6 lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Expected Impact
              </p>
              <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                Target Outcomes
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#172B3A]">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5276D8]" />
                    <span className="leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Practices */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#747F89]">
            Adjacent Advisory Practices
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siblingServices.map((other) => (
              <div
                key={other.slug}
                className="flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] p-6"
              >
                <div>
                  <span className="t8-tabular text-xs font-semibold text-[#5276D8]">
                    {other.number}
                  </span>
                  <h3 className="t8-display mt-2 text-xl font-semibold text-[#172B3A]">
                    {other.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#54606A]">
                    {other.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenService(other.slug)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#5276D8]"
                >
                  <span>View Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTASection
        title={`Discuss ${service.name} priorities with our senior partners.`}
        onConsult={() => onRequestServiceConsultation(service.name)}
      />
    </div>
  );
};
