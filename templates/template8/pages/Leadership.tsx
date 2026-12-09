import React from 'react';
import { MERIDIAN_LEADERSHIP } from '../data/corporateData';
import { Breadcrumb } from '../components/Breadcrumb';
import { Button } from '../components/Button';
import { LeadershipProfileCard } from '../components/LeadershipProfileCard';
import { ConsultationCTASection } from '../sections/ConsultationCTASection';

export interface LeadershipProps {
  onNavigateHome: () => void;
  onConsult: () => void;
  onExploreAbout: () => void;
}

export const Leadership: React.FC<LeadershipProps> = ({
  onNavigateHome,
  onConsult,
  onExploreAbout,
}) => {
  const founder =
    MERIDIAN_LEADERSHIP.find((item) => item.isFounder) ??
    MERIDIAN_LEADERSHIP[0];
  const executiveTeam = MERIDIAN_LEADERSHIP.filter(
    (item) => item.id !== founder.id
  );

  return (
    <div>
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <Breadcrumb
            items={[
              { label: 'Home', onClick: onNavigateHome },
              { label: 'Leadership' },
            ]}
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5276D8]">
                Firm Leadership (Fictional Sample Team)
              </p>
              <h1
                className="t8-display mt-3 text-4xl font-semibold leading-[1.1] text-[#172B3A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Senior partners personally accountable for strategy, execution, and continuity.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#747F89]">
                Note: The executive names, titles, and biographies below belong to a fictional demonstration consulting firm crafted for this template.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile Feature */}
      <section className="border-b border-[#172B3A]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 border border-[#172B3A]/12 bg-[#F7F7F3] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] w-full overflow-hidden border border-[#172B3A]/12 bg-[#E5E8EB]">
                <img
                  src={founder.portrait}
                  alt={founder.portraitAlt}
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
                Founder &amp; Managing Practice Lead
              </p>
              <h2 className="t8-display mt-2 text-3xl font-semibold text-[#172B3A] sm:text-4xl">
                {founder.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#747F89]">
                {founder.role} · {founder.tenure}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#54606A]">
                {founder.bio}
              </p>

              <div className="mt-7 border-t border-[#172B3A]/12 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#747F89]">
                  Primary Practice Focus
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {founder.expertise.map((area) => (
                    <div
                      key={area}
                      className="border border-[#172B3A]/12 bg-[#FFFFFF] px-4 py-3 text-xs font-medium text-[#172B3A]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="primary" size="md" onClick={onConsult}>
                  Request Partner Discussion
                </Button>
                <Button variant="secondary" size="md" onClick={onExploreAbout}>
                  Firm Background
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Practice Partners */}
      <section className="border-b border-[#172B3A]/12 bg-[#F7F7F3]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
            Management Team
          </p>
          <h2 className="t8-display mt-2 text-3xl font-semibold text-[#172B3A]">
            Practice &amp; Commercial Partners
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MERIDIAN_LEADERSHIP.map((profile) => (
              <LeadershipProfileCard key={profile.id} profile={profile} />
            ))}
          </div>

          <div className="mt-10 border-t border-[#172B3A]/12 pt-6 text-xs text-[#747F89]">
            {executiveTeam.length} partner leads oversee Operations, Technology, and Commercial Pricing practices alongside the Founder.
          </div>
        </div>
      </section>

      <ConsultationCTASection onConsult={onConsult} />
    </div>
  );
};
