"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, CheckCheck, Image as ImageIcon, Layers, MessageSquareText, Paperclip, Scissors } from "lucide-react";

const steps = [
  ["Crée", "Pars de la conversation que tu as déjà.", "Ton IA connaît les exemples, le ton et le brief que tu lui as donnés. Demande-lui de déposer le texte et son visuel dans Hybana. Tu retrouves le brouillon prêt à relire."],
  ["Édite", "Coupe la vidéo. Ajuste sa miniature.", "Dans le Studio, compare deux versions, commente un passage précis et retire une longueur. Pour la miniature, déplace un titre ou ajoute une image en calque. Tu choisis ce que ton audience verra avant même de lancer la vidéo."],
  ["Publie", "Une version pour chaque réseau.", "Relis le texte et le visuel ensemble, choisis le compte et programme son créneau. Le calendrier te montre ce qui part, où et quand. Tu peux préparer toute ta semaine en une seule fois."],
  ["Suis", "Quel post t’a apporté des prospects ?", "Les stats te disent où ton contenu est vu. Un lien suivi vers ta ressource te montre ensuite les clics et les inscriptions attribués à chaque publication. Tu sais quel sujet mérite une suite."],
] as const;
const infographic = "/demo/proof/nano-banana-3.png";
const poster = "/videos/presentation-hybana-v2-65644d6b.webp";
const number = (n: number) => n.toLocaleString("fr-FR");
const appUrl = process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com";
const channels = [
  {name:"LinkedIn", caption:"Nano Banana 3 : cinq changements pour les équipes qui produisent des visuels.", day:"Jeu", hour:"9 h", icon:"linkedin"},
  {name:"Instagram", caption:"Modifier un seul objet sur une image ? Fais défiler les cinq nouveautés de Nano Banana 3.", day:"Ven", hour:"18 h", icon:"instagram"},
] as const;

function Prepare() {
  return <div className="story-compose"><div className="story-chat"><h4><MessageSquareText/> Dans ton IA</h4>
    <p>Reprends le ton de mon dernier post. Explique les cinq nouveautés de Nano Banana 3 et joins mon infographie.</p>
    <span className="story-file"><Paperclip/> Nano Banana 3.png</span>
    <div className="story-receipt"><CheckCheck/> Brouillon reçu dans Hybana</div></div>
    <div className="story-draft"><img src={infographic} alt="Infographie Nano Banana 3 et ses cinq nouveautés" loading="lazy"/><div><small>Brouillon LinkedIn</small><strong>Nano Banana 3 : ce qui change</strong></div></div>
  </div>;
}

function Studio() {
  const [image, setImage] = useState(false);
  const [cut, setCut] = useState(false);
  const [right, setRight] = useState(false);
  return <div className="story-editor"><div className="story-toolbar"><div className="story-switch" aria-label="Mode du Studio">
    <button aria-pressed={!image} onClick={() => setImage(false)}><Scissors/>Montage</button><button aria-pressed={image} onClick={() => setImage(true)}><ImageIcon/>Miniature</button></div></div>
    <div className="story-film"><img src={poster} alt="Image du film de présentation de Hybana" loading="lazy"/>
    {image ? <div className={"story-layer" + (right ? " right" : "")}>Dans les coulisses<br/>de Hybana</div> : <span className="story-time">00:12 / {cut ? "00:59" : "01:04"}</span>}</div>
    {image ? <div className="story-edit-action"><span><Layers/>Calque de texte</span><button onClick={() => setRight(!right)}>Placer à {right ? "gauche" : "droite"}</button></div>
      : <><div className={"story-timeline" + (cut ? " cut" : "")} aria-label="Passage sélectionné dans la vidéo">{Array.from({length:10},(_,i)=><i key={i} style={{backgroundImage:`url(${poster})`}}/>)}</div>
        <div className="story-edit-action"><span>{cut ? "5 secondes retirées" : "Passage de 00:12 à 00:17"}</span><button onClick={()=>setCut(!cut)}>{cut ? "Annuler la coupe" : "Retirer le passage"}</button></div></>}
  </div>;
}

function Publish() {
  const [index,setIndex] = useState(0);
  const [scheduled,setScheduled] = useState([false,false]);
  const c = channels[index];
  return <div className="story-publish"><div className="story-post"><div className="story-switch" aria-label="Version de la publication">
    {channels.map((item,i)=><button key={item.name} aria-pressed={i===index} onClick={()=>setIndex(i)}>{item.name}</button>)}</div>
    <p>{c.caption}</p><img src={infographic} alt="Visuel joint à la publication" loading="lazy"/></div>
    <div className="story-agenda"><h4><CalendarDays/> Calendrier</h4><div className="story-agenda-date">Novembre</div>
    {channels.map((item,i)=><div key={item.name} className={"story-agenda-row"+(index===i?" active":"")}><time>{item.day}<b>{12+i}</b></time><span><strong>{item.name}</strong>{item.hour} · {scheduled[i] ? "Programmé" : "À programmer"}</span>
      {scheduled[i] && <Check size={18}/>}</div>)}
    <button className="story-schedule" onClick={()=>setScheduled(old=>old.map((v,i)=>i===index?!v:v))}>{scheduled[index] ? "Annuler la programmation" : "Programmer sur "+c.name}</button>
    <span className="story-feedback" aria-live="polite">{scheduled[index] ? "Publication programmée · "+c.day.toLowerCase()+" "+c.hour : "Créneau choisi · "+c.day.toLowerCase()+" "+c.hour}</span></div></div>;
}

const weeks = [24600,31800,39700,52500];
const results = [
  {net:"LinkedIn",views:84300,clicks:1690,leads:248}, {net:"Instagram",views:41600,clicks:630,leads:87}, {net:"Facebook",views:22700,clicks:140,leads:35},
];
function Data() {
  const totals=results.reduce((a,r)=>({views:a.views+r.views,clicks:a.clicks+r.clicks,leads:a.leads+r.leads}),{views:0,clicks:0,leads:0});
  return <div className="story-report"><header><h4>Du post au prospect</h4><small>Novembre · Données illustratives</small></header>
    <div className="story-kpis">{[["Vues",totals.views],["Clics suivis",totals.clicks],["Inscriptions",totals.leads]].map(([label,n])=><div key={label}><small>{label}</small><strong>{number(Number(n))}</strong></div>)}</div>
    <div className="story-bars" aria-label="Vues par semaine">{weeks.map((n,i)=><div key={n}><strong>{number(n)}</strong><i style={{height: (n/52500*75)+"px",animationDelay:(i*90)+"ms"}}/><small>Semaine {i+1}</small></div>)}</div>
    <table><thead><tr><th>Réseau</th><th>Vues</th><th>Clics</th><th>Inscrits</th></tr></thead><tbody>{results.map(r=><tr key={r.net}><th>{r.net}</th><td>{number(r.views)}</td><td>{number(r.clicks)}</td><td>{r.leads}</td></tr>)}</tbody></table></div>;
}

const demos=[Prepare, Studio, Publish, Data];
export default function InterfaceShowcase() {
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("seen");observer.unobserve(entry.target);}});
    },{threshold:.12});
    root.current.querySelectorAll(".story-step").forEach(step=>observer.observe(step));
    return ()=>observer.disconnect();
  },[]);
  return <section className="hyb-story" id="comment" ref={root} aria-label="Comment fonctionne Hybana">
    <div className="oi-wide">{steps.map(([label,title,benefit],index)=>{
      const Demo=demos[index];
      return <article className="story-step" key={label} id={["creer","editer","publier","suivre"][index]}><header className="story-intro">
        <div className="story-index"><span>0{index+1}</span>{label}</div><h2>{title}</h2><p>{benefit}</p></header>
        <div className="story-window"><div className="story-brand"><img src="/logo.png" width="21" height="21" alt=""/>HYBANA<span>{["Brouillons","Studio","Publications","Données"][index]}</span></div><Demo/></div>
      </article>;})}<a className="btn btn--primary btn--lg" href={appUrl}>Créer mon espace Hybana <span aria-hidden="true">→</span></a></div>
  </section>;
}
