import type { Metadata } from "next";
import PageAccueil from "@/components/PageAccueil";
import SceneCreer from "@/components/motion/SceneCreer";
import SceneEditer from "@/components/motion/SceneEditer";
import SceneSuivre from "@/components/motion/SceneSuivre";

// La landing complète, à partager par son lien. Hors de Google (noindex, absente du sitemap)
// pour ne pas concurrencer l'accueil. Ne pas la bloquer dans robots.ts : le noindex ne serait plus lu.
export const metadata: Metadata = {
  title: { absolute: "Hybana" },
  alternates: { canonical: "/landing" },
  robots: { index: false, follow: true },
};

export default function LandingPage() {
  return <PageAccueil landing scenes={{ creer: <SceneCreer />, editer: <SceneEditer />, suivre: <SceneSuivre /> }} />;
}
