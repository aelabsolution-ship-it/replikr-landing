"use client";

import { useEffect, useRef, useState } from "react";

const scenes = [
  { key: "prepare", tab: "Crée", title: "Ton IA crée avec toi.", copy: "Prépare tes idées, tes textes et tes visuels avec l’IA de ton choix. Envoie ses propositions dans ton espace Hybana." },
  { key: "review", tab: "Finalise", title: "Le dernier réglage, c’est toi.", copy: "Vérifie le texte et le visuel. Ajuste ce qui doit l’être avant de préparer la publication." },
  { key: "publish", tab: "Publie", title: "Un créneau. Le bon réseau.", copy: "Retrouve tes publications dans le calendrier et organise leur diffusion sur les réseaux que tu as connectés." },
  { key: "data", tab: "Suis", title: "Tes contenus sont partis. Et ensuite ?", copy: "Consulte les résultats disponibles : vues, clics et inscriptions suivies. Leur disponibilité dépend des réseaux connectés." },
] as const;
const menu = ["Tableau de bord", "Studio", "Ressources", "Données", "Sponsors"];
const iconNames = ["squares-four", "film-strip", "books", "chart-bar", "handshake"];
const titles = ["Une petite demande n’est pas toujours rapide.", "Les trois questions à poser avant de dire oui.", "Une méthode simple pour garder le fil."];
const appUrl = process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com";

function Calendar({ selected = false }: { selected?: boolean }) {
  return <div className="im-calendar"><div className="im-calendar-title">Ta semaine <span>Lun — Dim</span></div>
    <div className="im-days">{["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(d => <span key={d}>{d}</span>)}</div>
    <div className="im-cells">{Array.from({ length: 14 }, (_, i) => <div key={i} className={selected && i === 3 ? "im-cell-picked" : ""}><small>{i + 9}</small>
      {[1, 3, 5, 9].includes(i) && <span className={`im-slot im-slot-${i}`}><b>{i === 3 ? "Ton post" : "Publication"}</b><em>{i === 3 ? "9 h · LinkedIn" : "À relire"}</em></span>}</div>)}</div>
  </div>;
}

function Queue({ review = false }: { review?: boolean }) {
  return <div className={`im-queue ${review ? "im-queue-review" : ""}`}><h4>À valider <span>3</span></h4>
    {titles.map((title, i) => <div className="im-post-row" style={{ "--i": i } as React.CSSProperties} key={title}><span className="im-network">in</span><p>{title}</p><small>{i === 0 ? "À relire" : "Brouillon"}</small></div>)}
    <div className="im-ai-note"><img src="/logo.png" alt="" width="18" height="18"/>3 propositions, prêtes à relire.</div></div>;
}

function Prepare() {
  return <><div className="im-prompt"><span>Dans ton IA</span><p>« Prépare le texte et le visuel de cette publication, dans mon style. »</p><b>Envoyé à Hybana <i>✓</i></b></div>
    <div className="im-workspace"><Queue/><Calendar/></div><span className="im-demo-pointer" aria-hidden="true"/></>;
}

function Review() {
  return <div className="im-workspace im-review-workspace"><Queue review/><Calendar selected/>
    <div className="im-post-preview"><div className="im-preview-head"><span className="im-network">in</span><b>Aperçu de la publication</b><span>×</span></div>
      <p>« Tu peux regarder ça vite fait ? »</p><p>Avant de dire oui, posez ces trois questions : quel résultat, pour quand, avec quels éléments ?</p>
      <img className="im-example-image" src="/demo/proof/infographie-checklist.webp" alt="Exemple : les points à vérifier avant d’accepter une demande client" loading="lazy" width="864" height="1080"/>
      <div className="im-preview-actions"><span>Retoucher</span><b>Enregistrer les retouches <i>✓</i></b></div></div><span className="im-demo-pointer" aria-hidden="true"/>
  </div>;
}

function Data() {
  return <div className="im-data-scene"><div className="im-demo-metrics">{[["Publications", "12"], ["Vues connues", "8 420"], ["Contacts", "37"]].map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div>
    <div className="im-data-grid"><div className="im-chart"><h4>La portée de vos publications</h4><div className="im-chart-grid"/><svg viewBox="0 0 600 200" aria-label="Exemple de courbe de portée"><path className="im-chart-area" d="M0 180 L45 165 L90 170 L135 120 L180 140 L225 110 L270 135 L315 80 L360 95 L405 40 L450 65 L495 25 L540 45 L600 8 L600 200 L0 200Z"/><path className="im-chart-line" d="M0 180 L45 165 L90 170 L135 120 L180 140 L225 110 L270 135 L315 80 L360 95 L405 40 L450 65 L495 25 L540 45 L600 8"/></svg><span>Vues cumulées des publications · chiffres d’illustration</span></div>
    <div className="im-distribution"><h4>Publications par réseau</h4><div className="im-donut"><b>12<small>publications</small></b></div><div className="im-chart-legend"><span>LinkedIn</span><span>Instagram</span><span>Facebook</span></div></div></div>
    <div className="im-data-footer"><span>Les vues</span><i>→</i><span>Les clics</span><i>→</i><span>Les inscriptions</span><b>Tout au même endroit.</b></div></div>;
}

export default function InterfaceShowcase() {
  const [scene, setScene] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setReduced(preference.matches); setHidden(document.hidden); };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .22 });
    if (root.current) observer.observe(root.current);
    sync(); preference.addEventListener("change", sync); document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); preference.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);
  const running = auto && visible && !reduced && !hidden;
  useEffect(() => { if (!running) return; const timer = window.setTimeout(() => setScene(i => (i + 1) % scenes.length), 8500); return () => window.clearTimeout(timer); }, [running, scene]);
  const select = (index: number) => { setAuto(false); setScene(index); };
  return <section className="interface-motion" id="comment" ref={root} aria-labelledby="interface-motion-title">
    <div className="oi-wide"><div className="im-section-heading"><span className="im-eyebrow">Ton IA crée. Hybana prend la suite.</span><h2 id="interface-motion-title">De ta création<br/><em>à sa publication.</em></h2><p>Tu crées dans ton IA. Tu finalises dans Hybana. Tu publies sur tes réseaux.</p></div>
      <div className="im-controls"><div role="tablist" aria-label="Découvrir le fonctionnement de Hybana">{scenes.map((item, index) => <button key={item.key} type="button" role="tab" id={`im-tab-${index}`} aria-controls="im-panel" aria-selected={scene === index} tabIndex={scene === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? scenes.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + scenes.length) % scenes.length;
        select(next); document.getElementById(`im-tab-${next}`)?.focus();
      }}><small>0{index + 1}</small>{item.tab}</button>)}</div><button className="im-pause" type="button" onClick={() => setAuto(value => !value)} aria-pressed={!auto}>{auto ? "Mettre en pause" : "Reprendre l’animation"}</button></div>
      <div className={`im-product ${running ? "is-playing" : "is-paused"}`}><div className="im-product-bar"><div><img src="/logo.png" alt="Hybana" width="23" height="23"/><b>HYBANA</b></div><span>Exemple illustré de l’interface</span><i aria-hidden="true"/></div>
        <div className="im-product-body"><aside aria-hidden="true">{menu.map((name, i) => <div key={name} className={i === (scene === 3 ? 3 : 0) ? "im-nav-active" : ""}><span style={{ maskImage: `url('/icons/ui/${iconNames[i]}-duotone.svg')` }}/>{name}</div>)}</aside>
          <div className={`im-scene im-scene-${scenes[scene].key}`} key={scenes[scene].key} role="tabpanel" id="im-panel" aria-labelledby={`im-tab-${scene}`} tabIndex={0}>
            {scene === 0 ? <Prepare/> : scene === 1 ? <Review/> : scene === 2 ? <div className="im-publish-scene"><div className="im-publish-head"><span className="im-network">in</span><h4>Prêt à publier</h4><b>Lundi · 9 h</b></div><Calendar selected/><div className="im-publish-done">✓ Publication programmée</div></div> : <Data/>}
          </div></div><div className="im-progress" key={`progress-${scene}`} aria-hidden="true"><i/></div></div>
      <div className="im-scene-caption"><h3>{scenes[scene].title}</h3><p>{scenes[scene].copy}</p></div>
      <a href={appUrl} className="btn btn--primary btn--lg">Ouvrir mon espace Hybana <span aria-hidden="true">→</span></a>
    </div>
  </section>;
}
