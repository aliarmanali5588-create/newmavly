import React, { useState } from 'react';
import type { LeadershipProfile } from '../data/corporateData';

export interface LeadershipProfileCardProps {
  profile: LeadershipProfile;
}

export const LeadershipProfileCard: React.FC<LeadershipProfileCardProps> = ({
  profile,
}) => {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="flex flex-col border border-[#172B3A]/12 bg-[#FFFFFF]">
      <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#172B3A]/10 bg-[#E5E8EB]">
        {!imgErr ? (
          <img
            src={profile.portrait}
            alt={profile.portraitAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-xs uppercase tracking-[0.16em] text-[#747F89]">
            {profile.name}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5276D8]">
            {profile.role}
          </p>
          <h3 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A]">
            {profile.name}
          </h3>
          <p className="mt-1 text-xs text-[#747F89]">{profile.tenure}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#54606A]">
            {profile.bio}
          </p>
        </div>

        <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#747F89]">
            Areas of Expertise
          </p>
          <ul className="mt-2.5 space-y-1.5 text-xs text-[#172B3A]">
            {profile.expertise.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <span className="h-1 w-1 shrink-0 bg-[#5276D8]" aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};
