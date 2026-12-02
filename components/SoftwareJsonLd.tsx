import { readFileSync } from "node:fs";
import path from "node:path";

// Données structurées de l'accueil (schema.org).
// - SoftwareApplication : volontairement sans prix (affichés dans l'app) et sans note ni avis.
// - Organization et Person reprennent les @id d'aelabsolution.com : les moteurs relient
//   ainsi Hybana à Aelab Solution et à Ludovic Nédélec (même entité sur les deux sites).
// - FAQPage : lue dans content/replikr.html au build, pour rester identique à la FAQ visible.

const AELAB = "https://www.aelabsolution.com";
const sameAs = ["https://www.linkedin.com/in/ludovic-n%C3%A9d%C3%A9lec-502138357/", "https://www.youtube.com/@LudovicNedelec"];

const decode = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&#8239;/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

function faqFromLanding() {
  const html = readFileSync(path.join(process.cwd(), "content/replikr.html"), "utf8");
  const items = [...html.matchAll(/<details class="faq__item"[^>]*><summary class="faq__question"><span>([\s\S]*?)<\/span>[\s\S]*?<div class="faq__answer">([\s\S]*?)<\/div><\/details>/g)];
  if (items.length === 0) throw new Error("FAQ introuvable dans content/replikr.html (données structurées)");
  return items.map(([, q, a]) => ({ "@type": "Question", name: decode(q), acceptedAnswer: { "@type": "Answer", text: decode(a) } }));
}

// Graphe commun à l'accueil et à /entreprises : logiciel, éditeur, fondateur.
// La FAQ n'est ajoutée que sur l'accueil, la seule page qui en affiche une.
const graph = [
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.hybana.com/#software",
      name: "Hybana",
      alternateName: "Replikr",
      description: "Hybana transforme votre expertise en posts et en images pour attirer vos futurs clients. Partez de vos documents, vidéos ou notes vocales.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://www.hybana.com",
      inLanguage: "fr",
      publisher: { "@id": `${AELAB}/#organization` },
      creator: { "@id": `${AELAB}/#ludovic` },
    },
    {
      "@type": "Organization",
      "@id": `${AELAB}/#organization`,
      name: "Aelab Solution",
      url: `${AELAB}/`,
      description: "Formation IA et réseaux sociaux pour les équipes, à distance. Éditeur de Hybana.",
      founder: { "@id": `${AELAB}/#ludovic` },
    },
    {
      "@type": "Person",
      "@id": `${AELAB}/#ludovic`,
      name: "Ludovic Nédélec",
      jobTitle: "Formateur IA et réseaux sociaux, fondateur d'Aelab Solution",
      url: `${AELAB}/`,
      sameAs,
    },
];

export default function SoftwareJsonLd({ withFaq = true }: { withFaq?: boolean }) {
  const faq = { "@type": "FAQPage", "@id": "https://www.hybana.com/#faq", mainEntity: faqFromLanding() };
  const data = { "@context": "https://schema.org", "@graph": withFaq ? [...graph, faq] : graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
