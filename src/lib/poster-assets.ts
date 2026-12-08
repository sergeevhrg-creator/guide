import type { ImageId } from "@/lib/image-credits";
import { imageCredits } from "@/lib/image-credits";

export const pavelImages = { portrait: "/assets/pavel-carapuca.jpg" };

// A photo must document an identifiable stop, not merely the island or a promotional collage.
export const tourPhotoNeeds: Record<
  string,
  Record<"en" | "be" | "uk" | "ru" | "de" | "fr", string>
> = {
  wine: {
    en: "Photo needed: Quinta do Barbusano vineyard, São Vicente",
    de: "Foto benötigt: Weinberg der Quinta do Barbusano, São Vicente",
    fr: "Photo nécessaire : vignoble de la Quinta do Barbusano, São Vicente",
    be: "Патрэбнае фота: вінаграднік Quinta do Barbusano, Сан-Вісэнтэ",
    uk: "Потрібне фото: виноградник Quinta do Barbusano, Сан-Вісенте",
    ru: "Нужно фото: виноградники Quinta do Barbusano, Сан-Висенте",
  },
};

export function tourVisual(id: string, neutral: ImageId) {
  return tourPhotoNeeds[id] ? null : imageCredits[neutral];
}
