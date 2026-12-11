"use client";

import { CheckCheck, Eye, Expand, MessageSquareText, Paperclip } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const scenes = [
  { key: "prepare", tab: "Crée", title: "Ton IA crée avec toi.", copy: "Prépare tes idées, tes textes et tes visuels avec l’IA de ton choix. Envoie ses propositions dans ton espace Hybana." },
  { key: "review", tab: "Finalise", title: "Le dernier réglage, c’est toi.", copy: "Vérifie le texte et le visuel. Ajuste ce qui doit l’être avant de préparer la publication." },
  { key: "publish", tab: "Publie", title: "Un créneau. Le bon réseau.", copy: "Retrouve tes publications dans le calendrier et organise leur diffusion sur les réseaux que tu as connectés." },
  { key: "data", tab: "Suis", title: "Tes contenus sont partis. Et ensuite ?", copy: "Consulte les résultats disponibles : vues, clics et inscriptions suivies. Leur disponibilité dépend des réseaux connectés." },
] as const;
const menu = ["Tableau de bord", "Studio", "Ressources", "Données", "Sponsors"];
const iconNames = ["squares-four", "film-strip", "books", "chart-bar", "handshake"];
const posts = [
  { title: "Nano Banana 3 : ce qui change", format: "Infographie", channel: "LinkedIn", image: "/demo/proof/nano-banana-3.png", text: "Déplacer un objet, isoler un calque, imposer une couleur. Voici cinq réglages du modèle d’images de Google, réunis sur une page.", alt: "Nano Banana 3, cinq changements illustrés par Ludovic Nédélec" },
  { title: "Avant de dire oui à une demande", format: "Checklist", channel: "LinkedIn", image: "/demo/proof/infographie-checklist.webp", text: "Quel résultat, pour quand et avec quels éléments ? Trois questions à poser avant de s’engager.", alt: "Checklist pour clarifier une demande client" },
  { title: "Du brief au premier post", format: "Carrousel", channel: "Instagram", image: "/demo/proof/carrousel-1.webp", text: "Une idée par diapositive pour passer d’une demande à un contenu prêt à relire.", alt: "Première diapositive du carrousel" },
];
const appUrl = process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com";

function Prepare() {
  const post = posts[0];
  return <div className="hb-compose">
    <div className="hb-copydesk"><div className="hb-window-label"><MessageSquareText size={17}/> Conversation avec ton IA</div>
      <p className="hb-chat-line">Prépare un post LinkedIn sur Nano Banana 3. Joins mon infographie et dépose le brouillon dans Hybana.</p>
      <div className="hb-attachment"><Paperclip size={15}/> Infographie Nano Banana 3</div>
      <div className="hb-receipt"><CheckCheck size={18}/><span>Brouillon reçu dans Hybana</span></div>
    </div>
    <div className="hb-draft"><div className="hb-window-label"><span className="im-network">in</span> Brouillon LinkedIn</div>
      <h4>{post.title}</h4><p>{post.text}</p><div className="hb-paper"><img src={post.image} alt={post.alt} width="800" height="1000"/></div>
    </div>
  </div>;
}

function Review({ onInteract }: { onInteract: () => void }) {
  const [index, setIndex] = useState(0);
  const post = posts[index];
  return <div className="hb-review">
    <div className="hb-inbox"><h4>Posts à relire <small>{posts.length}</small></h4>
      <div className="hb-inbox-list">{posts.map((item, i) =>
        <button type="button" key={item.title} aria-pressed={i === index} onClick={() => { onInteract(); setIndex(i); }}>
          <img src={item.image} alt="" width="42" height="48"/><span><small>{item.channel} · {item.format}</small><b>{item.title}</b></span>
        </button>)}</div>
    </div>
    <article key={post.title} className="hb-proof"><div className="hb-proof-copy"><div className="hb-window-label"><Eye size={16}/> Aperçu {post.channel}</div><h4>{post.title}</h4><p>{post.text}</p>
      <a href={post.image} target="_blank" rel="noreferrer" onClick={onInteract}>Agrandir le visuel <Expand size={14}/></a></div>
      <div className="hb-paper"><img src={post.image} alt={post.alt}/></div>
    </article>
  </div>;
}

const weeks = [
  { label: "1 au 7", views: 1380 }, { label: "8 au 14", views: 1940 },
  { label: "15 au 21", views: 2210 }, { label: "22 au 28", views: 2890 },
];
const channels = [
  { label: "LinkedIn", posts: 6, views: 4560, color: "#afa9ee" },
  { label: "Instagram", posts: 4, views: 2680, color: "#83c6b8" },
  { label: "Facebook", posts: 2, views: 1180, color: "#ddb785" },
];
const number = (value: number) => value.toLocaleString("fr-FR");
function Data() {
  const total = weeks.reduce((sum, w) => sum + w.views, 0);
  return <div className="hb-report">
    <header><h4>Performance des contenus</h4><span>1 au 28 novembre · Données illustratives</span></header>
    <div className="hb-kpis">{[["Publications", "12"], ["Vues", number(total)], ["Clics suivis", "246"], ["Inscriptions", "37"]].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
    <div className="hb-report-mid"><section><h5>Vues par semaine</h5><div className="hb-chart-bars">{weeks.map((w, i) => <div key={w.label}><span>{number(w.views)}</span><i style={{height: (w.views / 2890 * 58) + "px", animationDelay: (i * 110) + "ms"}}/><small>{w.label}</small></div>)}</div></section>
      <section><h5>Vues par réseau</h5>{channels.map(c => <div className="hb-channel" key={c.label}><span>{c.label}</span><b>{number(c.views)}</b><div><i style={{width: c.views / total * 100 + "%", background: c.color}}/></div></div>)}</section></div>
    <section className="hb-ranking"><h5>Publications les plus vues</h5><table><thead><tr><th>Publication</th><th>Vues</th><th>Clics</th><th>Inscrits</th></tr></thead><tbody>
      {[0, 2, 1].map((id, rank) => <tr key={id}><td><img alt="" src={posts[id].image}/>{posts[id].title}</td><td>{["2 140", "1 380", "980"][rank]}</td><td>{[84, 51, 32][rank]}</td><td>{[14, 8, 5][rank]}</td></tr>)}
    </tbody></table></section>
  </div>;
}


function Calendar({ selected = false }: { selected?: boolean }) {
  return <div className="im-calendar"><div className="im-calendar-title">Novembre <span>Du 9 au 22 novembre</span></div>
    <div className="im-days">{["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map(d => <span key={d}>{d}</span>)}</div>
    <div className="im-cells">{Array.from({ length: 14 }, (_, i) => <div key={i} className={selected && i === 3 ? "im-cell-picked" : ""}><small>{i + 9}</small>
      {[1, 3, 5, 9].includes(i) && <span className={`im-slot im-slot-${i}`}><b>{i === 3 ? "Nano Banana 3" : "Publication"}</b><em>{i === 3 ? "9 h · LinkedIn" : "À relire"}</em></span>}</div>)}</div>
  </div>;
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
    <div className="oi-wide"><div className="im-section-heading"><h2 id="interface-motion-title">De ta création<br/><em>à sa publication.</em></h2><p>Tu crées dans ton IA. Tu finalises dans Hybana. Tu publies sur tes réseaux.</p></div>
      <div className="im-controls"><div role="tablist" aria-label="Découvrir le fonctionnement de Hybana">{scenes.map((item, index) => <button key={item.key} type="button" role="tab" id={`im-tab-${index}`} aria-controls="im-panel" aria-selected={scene === index} tabIndex={scene === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? scenes.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + scenes.length) % scenes.length;
        select(next); document.getElementById(`im-tab-${next}`)?.focus();
      }}><small>0{index + 1}</small>{item.tab}</button>)}</div><button className="im-pause" type="button" onClick={() => setAuto(value => !value)} aria-pressed={!auto}>{auto ? "Mettre en pause" : "Reprendre l’animation"}</button></div>
      <div className={`im-product ${running ? "is-playing" : "is-paused"}`}><div className="im-product-bar"><div><img src="/logo.png" alt="Hybana" width="23" height="23"/><b>HYBANA</b></div><span>Exemple illustré de l’interface</span><i aria-hidden="true"/></div>
        <div className="im-product-body"><aside aria-hidden="true">{menu.map((name, i) => <div key={name} className={i === (scene === 3 ? 3 : 0) ? "im-nav-active" : ""}><span style={{ maskImage: `url('/icons/ui/${iconNames[i]}-duotone.svg')` }}/>{name}</div>)}</aside>
          <div className={`im-scene im-scene-${scenes[scene].key}`} key={scenes[scene].key} role="tabpanel" id="im-panel" aria-labelledby={`im-tab-${scene}`} tabIndex={0}>
            {scene === 0 ? <Prepare/> : scene === 1 ? <Review onInteract={() => setAuto(false)}/> : scene === 2 ? <div className="im-publish-scene"><div className="im-publish-head"><span className="im-network">in</span><h4>Nano Banana 3 : ce qui change</h4><b>Jeudi 12 · 9 h</b></div><Calendar selected/><div className="im-publish-done">✓ Publication programmée</div></div> : <Data/>}
          </div></div><div className="im-progress" key={`progress-${scene}`} aria-hidden="true"><i/></div></div>
      <div className="im-scene-caption"><h3>{scenes[scene].title}</h3><p>{scenes[scene].copy}</p></div>
      <a href={appUrl} className="btn btn--primary btn--lg">Ouvrir mon espace Hybana <span aria-hidden="true">→</span></a>
    </div>
  </section>;
}
