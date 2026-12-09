import React from 'react';
import { Check } from 'lucide-react';

export interface AmenityListProps {
  items: string[];
}

export const AmenityList: React.FC<AmenityListProps> = ({ items }) => {
  return (
    <ul className="grid grid-cols-1 gap-3 border-t border-[#303C32]/14 pt-5 sm:grid-cols-2">
      {items.map((amenity) => (
        <li
          key={amenity}
          className="flex items-start gap-2.5 text-sm text-[#292C28]"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#697A64]" />
          <span>{amenity}</span>
        </li>
      ))}
    </ul>
  );
};
