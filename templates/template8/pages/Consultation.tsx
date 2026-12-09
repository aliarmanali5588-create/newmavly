import React from 'react';
import { MERIDIAN_CONTACT_INFO } from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { ConsultationForm } from '../components/ConsultationForm';

export interface ConsultationProps {
  initialService?: string;
  initialIndustry?: string;
  onNavigateHome: () => void;
  onExploreServices: () => void;
}

export const Consultation: React.FC<ConsultationProps> = ({
  initialService,
  initialIndustry,
  onNavigateHome,
  onExploreServices,
}) => {
  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Consultation' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Executive Scoping Intake
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Schedule an advisory briefing with Meridian Partners.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#747F89]">
                Template Demonstration Mode: This consultation brief performs full client-side validation without connecting to a live CRM or booking backend.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#172B3A]/14 bg-[#F7F7F3] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                  Introductory Briefing Cadence
                </p>
                <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
                  How Partner Scoping Works
                </h2>

                <ol className="mt-6 space-y-5 border-t border-[#172B3A]/12 pt-5 text-sm">
                  <li>
                    <span className="t8-tabular block text-xs font-semibold text-[#5276D8]">
                      01 · Context Review
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#54606A]">
                      Senior managing partners review your strategic objectives, organizational constraints, and priority timeline before meeting.
                    </p>
                  </li>
                  <li>
                    <span className="t8-tabular block text-xs font-semibold text-[#5276D8]">
                      02 · 30-Minute Diagnostic Call
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#54606A]">
                      Candid discussion assessing whether corporate strategy, operations, or organizational design yields the fastest near-term clarity.
                    </p>
                  </li>
                  <li>
                    <span className="t8-tabular block text-xs font-semibold text-[#5276D8]">
                      03 · Milestone Scope Proposal
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#54606A]">
                      Clear outline of team composition, governance cadence, and stage-gate deliverables.
                    </p>
                  </li>
                </ol>

                <div className="mt-6 border-t border-[#172B3A]/12 pt-5 text-xs text-[#747F89]">
                  <p className="font-semibold text-[#172B3A]">
                    {MERIDIAN_CONTACT_INFO.firmName}
                  </p>
                  <p className="mt-1">{MERIDIAN_CONTACT_INFO.email}</p>
                  <p className="t8-tabular mt-0.5">{MERIDIAN_CONTACT_INFO.phone}</p>
                  <button
                    type="button"
                    onClick={onExploreServices}
                    className="mt-4 cursor-pointer font-semibold uppercase tracking-[0.14em] text-[#5276D8] hover:text-[#172B3A]"
                  >
                    Review Practice Capabilities →
                  </button>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <ConsultationForm
                initialService={initialService}
                initialIndustry={initialIndustry}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
