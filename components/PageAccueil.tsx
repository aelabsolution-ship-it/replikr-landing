import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import path from "node:path";
import LandingEnhancements from "@/components/LandingEnhancements";
import FeatureWorkspace from "@/components/FeatureWorkspace";
import AvisSection from "@/components/AvisSection";
import HeroVsl from "@/components/HeroVsl";
import SoftwareJsonLd from "@/components/SoftwareJsonLd";
import AttenteLancement from "@/components/AttenteLancement";
import { LISTE_ATTENTE } from "@/lib/lancement";
import { blocListeAttente } from "@/lib/liste-attente";
import InterfaceShowcase, { WorkflowOverview } from "@/components/InterfaceShowcase";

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
const heroActions = /<div class="oi-hero__actions">[\s\S]*?<\/div><p class="solo-trial">[\s\S]*?<\/p>/;
if (!heroActions.test(beforeAvis)) throw new Error("Missing hero actions");
const ctaNav = `<a href="${appUrl}" class="btn btn--primary btn--sm nav__cta">Commencer gratuitement</a>`;
const connexion = `<a href="${appUrl}" class="nav__login">Se connecter</a>`;
const ctaFin = `<a href="${appUrl}" class="mega-cta"><span>Commencer `;
if (!parts[1].includes(ctaNav) || !parts[1].includes(connexion) || !afterAvis.includes(ctaFin)) throw new Error("Missing signup buttons");

// Les appels à l’inscription mènent au formulaire. Les pages légales restent accessibles.
function versionAttente() {
  return {
    header: parts![1].replace(connexion, "").replace(ctaNav, `<a href="#liste-attente" class="btn btn--primary btn--sm nav__cta">Rejoindre la liste</a>`),
    before: beforeAvis.replace(heroActions, blocListeAttente()),
    after: afterAvis.replace(ctaFin, `<a href="#liste-attente" class="mega-cta"><span>Me prévenir `),
  };
}

// /landing : la landing d'origine, héros compris. Tant que la liste d'attente est ouverte,
// ses boutons mènent au formulaire de l'accueil, avec les libellés déjà utilisés là-bas.
function versionLanding() {
  const liste = "/#liste-attente";
  const boutonHero = `<a href="${appUrl}" class="btn btn--primary btn--lg">Ouvrir mon espace <span`;
  if (!beforeAvis.includes(boutonHero)) throw new Error("Missing hero button");
  return {
    header: parts![1].replace(connexion, "").replace(ctaNav, `<a href="${liste}" class="btn btn--primary btn--sm nav__cta">Rejoindre la liste</a>`),
    before: beforeAvis.replace(boutonHero, `<a href="${liste}" class="btn btn--primary btn--lg">Rejoindre la liste d’attente <span`),
    after: afterAvis.replace(ctaFin, `<a href="${liste}" class="mega-cta"><span>Me prévenir `),
  };
}

function renderContent(html: string, cta?: {href: string; label: string}, scenes?: Record<string, ReactNode>) {
  return html.split("<!--hybana-interface-motion-->").map((part, index) => <div key={index}>
    {index > 0 && <><WorkflowOverview /><InterfaceShowcase cta={cta} scenes={scenes} /></>}<div dangerouslySetInnerHTML={{ __html: part }}/>
  </div>);
}

export default function PageAccueil({ landing = false, scenes }: { landing?: boolean; scenes?: Record<string, ReactNode> }) {
  const attente = LISTE_ATTENTE;
  const page = !attente ? { header: parts![1], before: beforeAvis, after: afterAvis } : landing ? versionLanding() : versionAttente();
  const cta = attente ? { href: landing ? "/#liste-attente" : "#liste-attente", label: "Rejoindre la liste d’attente" } : undefined;
  return <>
    {!landing && <SoftwareJsonLd />}
    <div dangerouslySetInnerHTML={{ __html: page.header }} />
    <main data-lancement={attente ? "attente" : "ouvert"}>
      {renderContent(page.before, cta, scenes)}
      <FeatureWorkspace />
      <AvisSection />
      {renderContent(page.after, cta)}
    </main>
    <div dangerouslySetInnerHTML={{ __html: parts![3] }} />
    <LandingEnhancements /><HeroVsl />{attente && !landing && <AttenteLancement />}
  </>;
}
