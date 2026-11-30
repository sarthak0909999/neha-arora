// file: src/config/images.ts
// NEHA ARORA — THE ATELIER · centralized image manifest.
// TO REPLACE WITH CLIENT PHOTOGRAPHY: swap the `src` values (keep the slot keys),
// update `alt` text, and remove the retired entry from `credits`.
// All demo images: Pexels License (free for commercial use, no attribution required).
// https://www.pexels.com/license/ — download records kept in CREDITS.md.
// None of these photographs depict Neha Arora's actual designs or collections.

export type ImageSlot = {
  src: string;
  alt: string;
  /** Intrinsic aspect of the downloaded demo asset; containers fix their own ratio. */
  width: number;
  height: number;
  pexelsId: string;
};

const img = (name: string, alt: string, width: number, height: number, pexelsId: string): ImageSlot => ({
  src: `/images/${name}.jpg`,
  alt,
  width,
  height,
  pexelsId,
});

export const images = {
  "hero-couture": img("hero-couture", "Couture portrait in ivory bridal finery, warm natural light", 1400, 1867, "38526712"),
  "hero-texture": img("hero-texture", "Close-up of hand embroidery on fabric", 1400, 933, "6276032"),
  "brand-portrait": img("brand-portrait", "Editorial portrait in a contemporary designer ensemble", 1400, 2100, "34039340"),
  "chapter-bridal": img("chapter-bridal", "Bride in ivory couture bridal wear with hand embroidery", 1400, 1750, "29368877"),
  "chapter-contemporary": img("chapter-contemporary", "Model in a contemporary designer ensemble, studio light", 1400, 1750, "37982893"),
  "chapter-bespoke": img("chapter-bespoke", "Model in a bespoke couture creation with sculptural detail", 1400, 1750, "41293355"),
  "craft-embroidery": img("craft-embroidery", "Macro detail of metallic thread embroidery", 1400, 933, "16430929"),
  "craft-thread": img("craft-thread", "Spools of thread and needlework detail", 1400, 1867, "7498815"),
  "craft-stitch": img("craft-stitch", "Hand stitching in progress on fine fabric", 1400, 933, "40989568"),
  "craft-loom": img("craft-loom", "Woven fabric texture in warm neutral tones", 1400, 933, "4863013"),
  "atelier-interior": img("atelier-interior", "Atelier studio interior with fabrics and workspace", 1400, 1050, "9850083"),
  "atelier-detail": img("atelier-detail", "Garment on a dress form in the studio", 1400, 1750, "8311880"),
  "atelier-tape": img("atelier-tape", "Measuring tape and tailoring tools on the workbench", 1400, 933, "10895042"),
  "gallery-1": img("gallery-studio-a", "Elegant woman posing in high-contrast studio fashion", 1400, 2101, "13327309"),
  "gallery-2": img("gallery-studio-b", "Two women posing elegantly in a fashion studio", 1400, 2100, "11844304"),
  "gallery-3": img("gallery-3", "Couture detail, embroidery close-up", 1400, 1867, "10454182"),
  "gallery-4": img("gallery-4", "Designer ensemble in movement", 1400, 1867, "32060316"),
  "gallery-5": img("gallery-5", "Editorial portrait in warm studio light", 1400, 933, "33049965"),
  "gallery-6": img("gallery-6", "Occasion-wear editorial composition", 1400, 1750, "19594072"),
  "step-discover": img("step-discover", "Couture consultation — a client and designer reviewing a creation", 1400, 2100, "8995906"),
  "step-personalize": img("step-personalize", "Exquisite fabric and embroidery details for personalization", 1400, 2100, "7641151"),
  "step-create": img("step-create", "Meticulous hand craftsmanship bringing a creation to life", 1400, 2100, "6276020"),
} as const;

export type ImageKey = keyof typeof images;

/** Human-readable credits for the handover record (see CREDITS.md). */
export const credits = Object.entries(images).map(([key, slot]) => ({
  slot: key,
  source: `https://www.pexels.com/photo/${slot.pexelsId}/`,
  license: "Pexels License",
}));