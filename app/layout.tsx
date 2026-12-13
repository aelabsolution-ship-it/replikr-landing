import type { Metadata } from "next";
import { Figtree, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "../public/reference/styles.css";
import "../public/reference/styles/lofi-tokens.css";
import "../public/reference/replikr.css";
import "./replikr.css";
import "./sombre.css";
import "./solo.css";
import "./profile-scan.css";
import "./document-demo.css";
import "./proof.css";
import "./hero-motion.css";
import "./vsl.css";
import "./layout-spacing.css";
import "./interface-motion.css";
import "./story.css";
import "./claude-conversation.css";
import "./demo-editorial.css";
import "./landing-sections.css";
import "./feature-workspace.css";
import "./liste-attente.css";

// Typographie façon Raycast : Inter partout (titres, texte, interface).
const interFont = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Le nom de marque HYBANA s'écrit en Figtree, en capitales (charte, 10 oct. 2026).
const brandFont = Figtree({ subsets: ["latin"], weight: ["500"], variable: "--font-brand", display: "swap" });
const monoFont = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-ibm-plex", display: "swap" });

// Titre et description visent les indépendants et formateurs (décision de Ludovic du 2026-12-02,
// « Plutot les indépendant pour Hybana ») ; le H1 de la page reste celui qu'il a choisi.
const title = "Hybana | Crée avec ton IA. Finalise et publie.";
const promesse = "Crée ton contenu avec ton IA. Finalise et publie avec Hybana.";
const description = "Crée ton contenu avec ton IA habituelle. Retrouve-le dans Hybana pour finaliser l’édition, relire et publier sur tes réseaux.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hybana.com"), title, description,
  alternates: { canonical: "/" },
  openGraph: { title: promesse, description, type: "website", locale: "fr_FR", url: "https://www.hybana.com", siteName: "Hybana" },
  twitter: { card: "summary_large_image", title: promesse, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr" className={[interFont.variable, brandFont.variable, monoFont.variable].join(" ")}><body className="oi-page">{children}</body></html>;
}
