import { readFileSync } from "node:fs";
import path from "node:path";
import LandingEnhancements from "@/components/LandingEnhancements";
import AvisSection from "@/components/AvisSection";
import HeroVsl from "@/components/HeroVsl";
import SoftwareJsonLd from "@/components/SoftwareJsonLd";
import InterfaceShowcase from "@/components/InterfaceShowcase";

export const dynamic = "force-static";

// Reviewed, repository-owned HTML; read at build time, with no visitor input.
const appUrl = (process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com").replace(/\/$/, "");
const landing = readFileSync(path.join(process.cwd(), "content/replikr.html"), "utf8").replaceAll("https://app.hybana.com", appUrl);
const parts = landing.match(/^([\s\S]*?)<main>([\s\S]*?)<\/main>([\s\S]*)$/);
if (!parts) throw new Error("Landing page must contain one main element");
// Pas de tarifs sur la landing : ils s'affichent dans l'app, après l'essai.
const [beforeAvis, afterAvis] = parts[2].split("<!-- avis-section -->");
if (afterAvis === undefined) throw new Error("Missing avis section marker");
function renderContent(html: string) {
  return html.split("<!--hybana-interface-motion-->").map((part, index) => <div key={index}>
    {index > 0 && <InterfaceShowcase/>}<div dangerouslySetInnerHTML={{ __html: part }}/>
  </div>);
}

export default function HomePage() {
  return <>
    <SoftwareJsonLd />
    <div dangerouslySetInnerHTML={{ __html: parts![1] }} />
    <main>
      {renderContent(beforeAvis)}
      <AvisSection />
      {renderContent(afterAvis)}
    </main>
    <div dangerouslySetInnerHTML={{ __html: parts![3] }} />
    <LandingEnhancements /><HeroVsl />
  </>;
}
