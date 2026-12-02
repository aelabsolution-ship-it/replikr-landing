import type { MetadataRoute } from "next";

// Les pages publiques du site. Mentions légales, CGV et confidentialité
// redirigent vers l'app (app.hybana.com), les liens /v/* vers le tracker : hors de ce sitemap.
// Une nouvelle page publique = une ligne ici.
// lastModified = date de la dernière vraie modification du contenu (à mettre à jour à la main
// quand la page change). Avant le 02/12/2026 c'était la date du build : toutes les pages
// semblaient modifiées à chaque déploiement, et Google finit par ignorer ce signal.
const pages: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-12-02" },
  { path: "/entreprises", lastModified: "2026-12-02" },
  { path: "/affiliation", lastModified: "2026-12-01" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({
    url: `https://www.hybana.com${path === "/" ? "" : path}`,
    lastModified,
  }));
}
