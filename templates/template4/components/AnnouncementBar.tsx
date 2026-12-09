import React from 'react';

export interface AnnouncementBarProps {
  onExploreRitual?: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  onExploreRitual,
}) => {
  return (
    <div className="border-b border-[#30251F]/10 bg-[#211F1C] px-4 py-2 text-center text-[#F5F0E8]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10.5px] uppercase tracking-[0.18em]">
        <span className="text-[#C8B69B]">
          Complimentary botanical travel vial with curated orders over $120
        </span>
        {onExploreRitual && (
          <button
            type="button"
            onClick={onExploreRitual}
            className="border-b border-[#C8B69B]/60 text-[#FBF9F5] transition-colors duration-200 hover:border-[#FBF9F5] hover:text-[#C8B69B]"
          >
            Explore Formulations
          </button>
        )}
      </div>
    </div>
  );
};
