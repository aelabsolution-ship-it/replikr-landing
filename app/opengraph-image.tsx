import { ogSize, renderOgImage } from "@/lib/og/render";

export const alt = "Hybana : crée avec ton IA, finalise et publie.";
export const size = ogSize;
export const contentType = "image/png";

// Le titre du héros de l'accueil (content/replikr.html).
export default function Image() {
  return renderOgImage({ line1: "Crée ton contenu avec ton IA.", line2: "Finalise et publie avec Hybana." });
}
