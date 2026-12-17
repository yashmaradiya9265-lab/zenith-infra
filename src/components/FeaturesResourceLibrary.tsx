"use client";

import WordDrum, { type DrumItem } from "@/components/ui/word-drum";
import { DEFAULT_AMENITIES } from "@/data/zenithInfraData";

type Props = {
  items?: DrumItem[];
  onOpenMenu?: () => void;
};

export default function FeaturesResourceLibrary({ items = DEFAULT_AMENITIES, onOpenMenu }: Props) {
  return (
    <WordDrum
      items={items.length > 0 ? items : DEFAULT_AMENITIES}
      spacing={18}
      label="Zenith Infra India · Amenities & Services"
      onOpenMenu={onOpenMenu}
    />
  );
}
