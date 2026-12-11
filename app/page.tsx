import { readFileSync } from "node:fs";
import path from "node:path";
import LandingEnhancements from "@/components/LandingEnhancements";
import FeatureWorkspace from "@/components/FeatureWorkspace";
import AvisSection from "@/components/AvisSection";
import HeroVsl from "@/components/HeroVsl";
import SoftwareJsonLd from "@/components/SoftwareJsonLd";
import InterfaceShowcase, { WorkflowOverview } from "@/components/InterfaceShowcase";

export const dynamic = "force-static";
export const metadata = { title: { absolute: "Hybana" } };

// Reviewed, repository-owned HTML; read at build time, with no visitor input.
const appUrl = (process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com").replace(/\/$/, "");
let landing = readFileSync(path.join(process.cwd(), "content/replikr.html"), "utf8").replaceAll("https://app.hybana.com", appUrl);
// Keep the approved film available on the public homepage even without deployment overrides.
const presentationUrl = process.env.NEXT_PUBLIC_HYBANA_VSL_URL || "/videos/presentation-hybana-v2-65644d6b.mp4";
const presentationPoster = process.env.NEXT_PUBLIC_HYBANA_VSL_POSTER || "/videos/presentation-hybana-v2-65644d6b.webp";
const safeMediaUrl = (value: string) => {
  if (!/^https:\/\//.test(value) && !/^\/(?!\/)/.test(value)) throw new Error("Presentation media must use HTTPS or a local asset path");
  return value.replace(/[&"<>]/g, c => ({"&":"&amp;", '"':"&quot;", "<":"&lt;", ">":"&gt;"}[c]!));
};
const src = safeMediaUrl(presentationUrl);
const poster = presentationPoster ? ` poster="${safeMediaUrl(presentationPoster)}"` : "";
landing = landing.replace("<!-- HYBANA_PRESENTATION -->", `<div class="hybana-hero-video"><video class="hybana-vsl__player" controls playsinline preload="metadata"${poster} width="1920" height="1080" aria-label="Présentation de Hybana par Ludovic Nédélec"><source src="${src}" type="video/mp4"><a href="${src}">Regarder la présentation de Hybana</a></video><button class="hybana-vsl__play" type="button" aria-label="Lire la vidéo de présentation de Hybana" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`);
const parts = landing.match(/^([\s\S]*?)<main>([\s\S]*?)<\/main>([\s\S]*)$/);
if (!parts) throw new Error("Landing page must contain one main element");

const [beforeAvis, afterAvis] = parts[2].split("<!-- avis-section -->");
if (afterAvis === undefined) throw new Error("Missing avis section marker");
function renderContent(html: string) {
  return html.split("<!--hybana-interface-motion-->").map((part, index) => <div key={index}>
    {index > 0 && <><WorkflowOverview /><InterfaceShowcase /></>}<div dangerouslySetInnerHTML={{ __html: part }}/>
  </div>);
}

export default function HomePage() {
  return <>
    <SoftwareJsonLd />
    <div dangerouslySetInnerHTML={{ __html: parts![1] }} />
    <main>
      {renderContent(beforeAvis)}
      <FeatureWorkspace />
      <AvisSection />
      {renderContent(afterAvis)}
    </main>
    <div dangerouslySetInnerHTML={{ __html: parts![3] }} />
    <LandingEnhancements /><HeroVsl />
  </>;
}
