import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MERIDIAN_BOARDROOM_IMG,
  MERIDIAN_HQ_IMG,
  MERIDIAN_LEADERSHIP,
  MERIDIAN_TIMELINE,
  MERIDIAN_VALUES,
} from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface AboutProps {
  onNavigateHome: () => void;
  onOpenLeadership: () => void;
  onConsult: () => void;
  onExploreStudies: () => void;
}

export const About: React.FC<AboutProps> = ({
  onNavigateHome,
  onOpenLeadership,
  onConsult,
  onExploreStudies,
}) => {
  return (
    <div>
      {/* Header Intro */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'About' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Firm Identity &amp; Heritage
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Senior advisory counsel grounded in analytical clarity and operational follow-through.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#54606A]">
                Meridian Partners is a fictional demonstration corporate consulting firm created to model executive positioning, governance depth, and multi-sector advisory practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are + Editorial Visual */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="Built as a senior-only alternative to layered generalist consultancies."
              />
              <p className="mt-5 text-sm leading-relaxed text-[#54606A] sm:text-base">
                Established enterprises rarely struggle from a shortage of slide decks. They encounter friction when capital allocation, organizational governance, supply reliability, and commercial pricing drift out of alignment.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#54606A] sm:text-base">
                Our model ensures the partners shaping strategic diagnosis work directly alongside client division presidents and operational leaders through execution milestones.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="aspect-[4/3] overflow-hidden border border-[#172B3A]/12 bg-[#E5E8EB]">
                  <img
                    src={MERIDIAN_HQ_IMG}
                    alt="Meridian Partners architectural concrete and glass headquarters"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden border border-[#172B3A]/12 bg-[#E5E8EB]">
                  <img
                    src={MERIDIAN_BOARDROOM_IMG}
                    alt="Senior advisors conferring around walnut conference table"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy, Mission & Vision */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <article className="border-t border-[#172B3A]/20 bg-[#FFFFFF] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Business Philosophy
              </p>
              <h2 className="t8-display mt-3 text-2xl font-semibold text-[#172B3A]">
                Decisive Focus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
                Strong organizations excel by concentrating executive bandwidth on the handful of operational levers that compound return on capital—and cleanly halting low-yield distractions.
              </p>
            </article>

            <article className="border-t border-[#172B3A]/20 bg-[#FFFFFF] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Firm Mission
              </p>
              <h2 className="t8-display mt-3 text-2xl font-semibold text-[#172B3A]">
                Measurable Readiness
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
                To equip leadership teams with candid diagnostics, clear governance structures, and operational discipline capable of withstanding competitive and macroeconomic shifts.
              </p>
            </article>

            <article className="border-t border-[#172B3A]/20 bg-[#FFFFFF] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Long-Term Vision
              </p>
              <h2 className="t8-display mt-3 text-2xl font-semibold text-[#172B3A]">
                Enduring Institutions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
                Helping mid-market leaders and established enterprises evolve into resilient, accountable institutions where strategy and execution reinforce one another seamlessly.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Firm Evolution (Illustrative)"
            title="Milestones in building an integrated corporate practice."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {MERIDIAN_TIMELINE.map((step) => (
              <div
                key={step.year}
                className="border-t border-[#5276D8] pt-5"
              >
                <span className="t8-tabular text-2xl font-semibold text-[#172B3A]">
                  {step.year}
                </span>
                <h3 className="t8-display mt-2 text-lg font-semibold text-[#172B3A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#54606A]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Managing Partners (Sample Profiles)"
              title="Direct leadership involvement across every advisory mandate."
            />
            <Button variant="secondary" size="md" onClick={onOpenLeadership}>
              Full Leadership Directory
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MERIDIAN_LEADERSHIP.map((leader) => (
              <div
                key={leader.id}
                className="flex flex-col justify-between border border-[#172B3A]/12 bg-[#FFFFFF] p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5276D8]">
                    {leader.role}
                  </p>
                  <h3 className="t8-display mt-2 text-xl font-semibold text-[#172B3A]">
                    {leader.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#747F89]">{leader.tenure}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
                    {leader.bio}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenLeadership}
                  className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#5276D8]"
                >
                  <span>View Partner Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Operating Principles"
            title="Core values governing how our teams advise."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {MERIDIAN_VALUES.map((val) => (
              <div
                key={val.number}
                className="border-t border-[#172B3A]/16 pt-5"
              >
                <span className="t8-tabular text-xs font-semibold tracking-[0.16em] text-[#5276D8]">
                  {val.number}
                </span>
                <h3 className="t8-display mt-2 text-xl font-semibold text-[#172B3A]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#54606A]">
                  {val.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTASection
        onConsult={onConsult}
        onSecondaryAction={onExploreStudies}
      />
    </div>
  );
};
