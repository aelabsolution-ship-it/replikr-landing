import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import LandingEnhancements from "@/components/LandingEnhancements";
import TestMotion from "./TestMotion";
import { BOOT } from "./boot";
import "../test.css";

export const dynamic = "force-static";

// Page de test du positionnement Hybana v2 (cahier des charges du 05/12/2026) :
// « Ce qu'il manque à votre IA pour vos réseaux sociaux ». Hors index et hors sitemap
// tant que Ludovic n'a pas tranché ; la page d'accueil (/) ne change pas.
const title = "Hybana : ce qu’il manque à votre IA pour vos réseaux sociaux";
const description = "Votre IA écrit. Hybana publie, envoie vos ressources et vous montre quel post a vendu. Pour Claude, ChatGPT, Gemini et toute IA compatible MCP.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/test" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { title, description, type: "website", locale: "fr_FR", url: "https://www.hybana.com/test", siteName: "Hybana" },
};

// Reviewed, repository-owned HTML; read at build time, with no visitor input.
const page = readFileSync(path.join(process.cwd(), "content/test.html"), "utf8");
const parts = page.match(/^([\s\S]*?)<main>([\s\S]*?)<\/main>([\s\S]*)$/);
if (!parts) throw new Error("Test page must contain one main element");

export default function TestPage() {
  return <>
    {/* Avant le premier affichage : états de départ des animations, sans clignotement. */}
    <script dangerouslySetInnerHTML={{ __html: BOOT }} />
    <div dangerouslySetInnerHTML={{ __html: parts![1] }} />
    <main className="v2-main">
      <div dangerouslySetInnerHTML={{ __html: parts![2] }} style={{ display: "contents" }} />
    </main>
    <div dangerouslySetInnerHTML={{ __html: parts![3] }} />
    <LandingEnhancements />
    <TestMotion />
  </>;
}
