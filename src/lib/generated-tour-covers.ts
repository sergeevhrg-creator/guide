import type { Lang } from "@/lib/i18n/lang";

type GeneratedTourCover = {
  src: string;
  alt: Record<Lang, string>;
  provenance: string;
};

// AI-assisted illustrations. All tours now use Pavel's own photos, so the list is empty;
// keep the hook in case a tour needs an illustration before a photo exists.
// Original note: illustrations generated for the site. They are deliberately
// textless so one cover can be paired with accessible, localized HTML copy in every locale.
export const generatedTourCovers: Record<string, GeneratedTourCover> = {};
