import { readFileSync } from "node:fs";
import path from "node:path";
import LandingEnhancements from "@/components/LandingEnhancements";
import LandingOffers from "@/components/LandingOffers";
import HeroVsl from "@/components/HeroVsl";
import SoftwareJsonLd from "@/components/SoftwareJsonLd";
import InterfaceShowcase from "@/components/InterfaceShowcase";

export const dynamic = "force-static";

// Reviewed, repository-owned HTML; read at build time, with no visitor input.
const appUrl = (process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com").replace(/\/$/, "");
let landing = readFileSync(path.join(process.cwd(), "content/replikr.html"), "utf8").replaceAll("https://app.hybana.com", appUrl);
// A reviewed cut can be supplied without copying video binaries into the code checkout.
const presentationUrl = process.env.NEXT_PUBLIC_HYBANA_VSL_URL || "";
const presentationPoster = process.env.NEXT_PUBLIC_HYBANA_VSL_POSTER || "";
const safeMediaUrl = (value: string) => {
  if (!/^https:\/\//.test(value) && !/^\/(?!\/)/.test(value)) throw new Error("Presentation media must use HTTPS or a local asset path");
  return value.replace(/[&"<>]/g, c => ({"&":"&amp;", '"':"&quot;", "<":"&lt;", ">":"&gt;"}[c]!));
};
if (presentationUrl) {
  const src = safeMediaUrl(presentationUrl);
  const poster = presentationPoster ? ` poster="${safeMediaUrl(presentationPoster)}"` : "";
  landing = landing.replace(/<div class="hybana-v2-presentation">[\s\S]*?<\/div>/, `<div class="hybana-hero-video"><video class="hybana-vsl__player" controls playsinline preload="metadata"${poster} width="1920" height="1080" aria-label="Présentation de Hybana par Ludovic Nédélec"><source src="${src}" type="video/mp4"><a href="${src}">Regarder la présentation de Hybana</a></video><button class="hybana-vsl__play" type="button" aria-label="Lire la vidéo de présentation de Hybana" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button></div>`);
}
const parts = landing.match(/^([\s\S]*?)<main>([\s\S]*?)<\/main>([\s\S]*)$/);
if (!parts) throw new Error("Landing page must contain one main element");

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
      <LandingOffers appUrl={appUrl} />
      {renderContent(afterAvis)}
    </main>
    <div dangerouslySetInnerHTML={{ __html: parts![3] }} />
    <LandingEnhancements /><HeroVsl />
  </>;
}
