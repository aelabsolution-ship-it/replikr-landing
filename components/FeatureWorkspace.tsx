"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowRight, BookOpen, Check, ChevronRight, Clapperboard, ExternalLink, Handshake, Link2, NotebookPen, Plus, Search, Users, X } from "lucide-react";

const areas = [
  { id: "ideas", label: "Bloc-notes vidéo", icon: NotebookPen },
  { id: "resources", label: "Ressources", icon: BookOpen },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "sponsors", label: "Sponsors", icon: Handshake },
] as const;
type Area = typeof areas[number]["id"];
const guides = [
  { id: "cowork-en-une-page", title: "Cowork en une page", pages: 3, views: 36 },
  { id: "proteger-ses-donnees", title: "Protéger ses données en utilisant l’IA", pages: 9, views: 21 },
];
const contacts = [
  ["Léa", "lea@example.org", 0, "LinkedIn", "Les six réglages", "2026-12-11"],
  ["Sam", "sam@example.org", 1, "YouTube", "Une IA sur mon PC", "2026-12-11"],
  ["Alix", "alix@example.org", 0, "Instagram", "Mon bureau avec l’IA", "2026-12-10"],
  ["Noé", "noe@example.org", 1, "LinkedIn", "Garder ses données en local", "2026-12-09"],
  ["Camille", "camille@example.org", 0, "LinkedIn", "Les six réglages", "2026-12-08"],
] as const;
type Idea = { id: number; title: string; note: string; related: number[] };
const initialIdeas: Idea[] = [
  { id: 1, title: "Mon IA sans Wi-Fi", note: "Couper le Wi-Fi avant de lancer le test.\n\nPoser la même question dans le train et au bureau. Filmer les deux réponses pour pouvoir les comparer au montage.", related: [2] },
  { id: 2, title: "Une IA gratuite sur mon PC", note: "Montrer l’installation, puis tester le modèle sur un document. Joindre le guide sur la protection des données.", related: [1] },
  { id: 3, title: "Les six réglages que je garde", note: "Ouvrir chaque réglage à l’écran et montrer un cas où il change vraiment la réponse.", related: [] },
];
function Ideas() {
  const [ideas, setIdeas] = useState(initialIdeas);
  const [active, select] = useState(1);
  const [query, search] = useState("");
  const filtered = ideas.filter(i => i.title.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr")));
  const idea = ideas.find(i => i.id === active)!;
  function add() {
    const id = Math.max(...ideas.map(i=>i.id)) + 1;
    setIdeas([...ideas,{ id, title:"Nouvelle idée", note:"", related:[] }]); search(""); select(id);
  }
  return <><header className="fw-heading"><div><small>Studio</small><h3>Idées vidéo</h3></div><button onClick={add} className="fw-primary"><Plus/> Nouvelle idée</button></header>
    <div className="fw-split"><div className="fw-master"><label className="fw-search"><Search/><input aria-label="Rechercher une idée" value={query} onChange={e=>search(e.target.value)} placeholder="Rechercher une idée"/></label>
      <div className="fw-rows">{filtered.map(i=><button key={i.id} aria-pressed={i.id===active} onClick={()=>select(i.id)}><NotebookPen/><span><b>{i.title}</b><small>{i.related.length ? i.related.length + (i.related.length === 1 ? " idée liée" : " idées liées") : "Note de tournage"}</small></span><ChevronRight/></button>)}
      {!filtered.length && <p>Aucune idée trouvée.</p>}</div></div>
      <IdeaEditor key={idea.id} idea={idea} ideas={ideas} select={select} link={id=>setIdeas(ideas.map(i=>{
        if(i.id!==active && i.id!==id) return i;
        const other=i.id===active?id:active;
        return i.related.includes(other)?i:{...i,related:[...i.related,other]};
      }))} save={(title,note)=>setIdeas(ideas.map(i=>i.id===active ? {...i,title,note} : i))}/>
    </div></>;
}
function IdeaEditor({idea,ideas,select,link,save}:{idea:Idea;ideas:Idea[];select:(id:number)=>void;link:(id:number)=>void;save:(title:string,note:string)=>void}) {
  const [title, setTitle]=useState(idea.title), [note,setNote]=useState(idea.note);
  const [connecting,setConnecting]=useState(false);
  const candidates=ideas.filter(i=>i.id!==idea.id && !idea.related.includes(i.id));
  const changed=title.trim()!==idea.title || note!==idea.note;
  const [saved, setSaved]=useState(false);
  return <form className="fw-editor" onSubmit={e=>{e.preventDefault();if(title.trim()){save(title.trim(),note);setTitle(title.trim());setSaved(true);}}}>
    <small>Fiche de l’idée</small><input className="fw-note-title" aria-label="Titre de l’idée" value={title} maxLength={120} required onChange={e=>setTitle(e.target.value)}/>
    <label className="fw-field">Notes<textarea aria-label="Notes de tournage" placeholder="Angle, exemple, prochaine étape…" value={note} onChange={e=>setNote(e.target.value)} maxLength={16000}/></label>
    {!!idea.related.length && <div className="fw-links"><small>Idée liée</small>{idea.related.map(id=><button type="button" key={id} onClick={()=>select(id)}><Link2/>{ideas.find(i=>i.id===id)?.title}<ArrowRight/></button>)}</div>}
    {candidates.length>0 && <div className="fw-connect">{connecting
      ? <label className="fw-field">Relier une idée<select value="" onChange={e=>{if(e.target.value){link(Number(e.target.value));setConnecting(false);}}}><option value="">Choisir une idée</option>{candidates.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select></label>
      : <button type="button" className="fw-text-button" onClick={()=>setConnecting(true)}><Link2/> Relier une idée</button>}</div>}
    <div className="fw-actions"><span role="status">{changed ? "Modifications en cours" : saved ? "Fiche enregistrée" : ""}</span><button className="fw-subtle" disabled={!changed || !title.trim()}><Check/> Enregistrer</button></div>
  </form>;
}
function Resources({openContacts}:{openContacts:(id:string)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [picked,setPicked]=useState(0);
  const chosen=guides[picked];
  return <><header className="fw-heading"><div><small>Pages de capture</small><h3>Mes ressources</h3></div><span className="fw-period">30 derniers jours</span></header>
    <div className="fw-guides">{guides.map((g,i)=>{
      const count=contacts.filter(c=>c[2]===i).length;
      return <article className="fw-guide" key={g.id}><button className="fw-cover" aria-label={"Ouvrir l’aperçu de "+g.title} onClick={()=>{setPicked(i);dialog.current?.showModal();}}>
        <img src={"/demo/resources/"+g.id+".webp"} alt={"Couverture du guide "+g.title} width="700" height="991" loading="lazy"/><span><ExternalLink/>Aperçu</span></button>
        <div className="fw-guide-body"><small>PDF · {g.pages} pages</small><h4>{g.title}</h4>
        <dl>{[["Vues",g.views],["Inscrits",count],["Conversion",Math.round(count/g.views*100)+" %"]].map(([label,v])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl>
        <button className="fw-text-button" onClick={()=>openContacts(g.id)}>Voir les contacts <ArrowRight/></button></div></article>})}</div>
    <dialog className="fw-preview" ref={dialog} aria-labelledby="fw-preview-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}>
      <div><header><strong id="fw-preview-title">{chosen.title}</strong><button aria-label="Fermer l’aperçu" onClick={()=>dialog.current?.close()}><X/></button></header>
      <img src={"/demo/resources/"+chosen.id+".webp"} alt={"Première page de "+chosen.title} width="700" height="991" loading="lazy"/></div>
    </dialog></>;
}
function Contacts({filter,change}:{filter:string;change:(s:string)=>void}) {
  const rows=contacts.filter(c=>!filter || guides[c[2]].id===filter);
  const [exported,setExported]=useState("");
  function download() {
    const fields=["email","prenom","date","page","post_origine","reseau","consentement","texte_consentement","ressource_envoyee"];
    const csv=[fields,...rows.map(([name,email,g,net,post,date])=>[email,name,date,guides[g].title,post,net,"oui","Recevoir le guide demandé","oui"])]
      .map(row=>row.map(cell=>'"'+cell.replaceAll('"','""')+'"').join(";")).join("\r\n");
    const url=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="contacts-hybana-demo.csv";a.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);setExported(rows.length+" contacts exportés");
  }
  return <><header className="fw-heading"><div><small>Ressources</small><h3>Mes contacts</h3></div><button className="fw-primary" onClick={download}><ArrowDownToLine/> Exporter en CSV</button></header>
    <div className="fw-tablebox"><div className="fw-filter"><b>{rows.length} contacts</b><label>Page<select value={filter} onChange={e=>{change(e.target.value);setExported("");}}><option value="">Toutes les pages</option>{guides.map(g=><option key={g.id} value={g.id}>{g.title}</option>)}</select></label></div>
    <div className="fw-table-scroll" tabIndex={0} role="region" aria-label="Tableau des contacts"><table><thead><tr><th>Contact</th><th>Post d’origine</th><th>Réseau</th><th>Inscription</th></tr></thead><tbody>{rows.map(([name,email,,net,post,date])=><tr key={email}><td><b>{name}</b><small>{email}</small></td><td>{post}</td><td>{net}</td><td>{date.slice(8)} déc.</td></tr>)}</tbody></table></div></div>
    <small className="fw-status" role="status">{exported}</small></>;
}
const stages=["Premier contact","En discussion","Signé","Livré","Payé","Perdu"];
const initialDeals=[
  {name:"NordVPN",stage:"En discussion",amount:800,work:"Une intégration YouTube",date:"2026-12-15"},
  {name:"Holly",stage:"Signé",amount:650,work:"Une vidéo courte",date:"2026-12-17"},
  {name:"Higgsfield",stage:"Livré",amount:900,work:"Une démo vidéo",date:"2026-12-18"},
  {name:"Hostinger",stage:"Payé",amount:750,work:"Un tutoriel sponsorisé",date:"2026-12-10"},
];
const euros=(v:number)=>v.toLocaleString("fr-FR")+" €";
function Sponsors() {
  const [deals,setDeals]=useState(initialDeals),[active,select]=useState(0);
  const d=deals[active];
  function update(patch:Partial<typeof d>){setDeals(deals.map((v,i)=>i===active?{...v,...patch}:v));}
  return <><header className="fw-heading"><div><small>Partenariats · données fictives</small><h3>Suivi des sponsors</h3></div><div className="fw-paid"><small>Encaissé en 2026</small><b>{euros(deals.reduce((sum,v)=>sum+(v.stage==="Payé"?v.amount:0),0))}</b></div></header>
    <div className="fw-split"><div className="fw-rows fw-deals">{deals.map((v,i)=><button key={v.name} aria-pressed={active===i} onClick={()=>select(i)}><span><b>{v.name}</b><small>{v.stage}</small></span><ChevronRight/></button>)}</div>
    <div className="fw-editor"><small>Fiche sponsor</small><h4>{d.name}</h4>
      <div className="fw-deliverable"><Clapperboard/><span><small>Livrable</small>{d.work}</span><b>{euros(d.amount)}</b></div>
      <label className="fw-field">Étape<select aria-label="Étape" value={d.stage} onChange={e=>update({stage:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
      <label className="fw-field">Prochaine relance<input type="date" value={d.date} onChange={e=>update({date:e.target.value})}/></label>
    </div></div></>;
}
export default function FeatureWorkspace() {
  const [area,setArea]=useState<Area>("ideas"),[filter,setFilter]=useState("");
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  const dest=(id:string)=>{setFilter(id);setArea("contacts");};
  return <section id="fonctionnalites" className="landing-extras" aria-labelledby="extras-title"><div className="oi-wide"><h2 id="extras-title">Les autres fonctionnalités</h2>
    <div className="fw-shell"><div className="fw-bar"><span><img src="/logo.png" width="22" height="22" alt=""/>HYBANA</span><small>Espace de démonstration</small></div>
    <fieldset className="fw-layout" disabled={!ready} aria-label="Démo interactive Hybana"><nav aria-label="Fonctionnalités de la démo">{areas.map(({id,label,icon:Icon})=><button key={id} aria-current={area===id?"page":undefined} onClick={()=>setArea(id)}><Icon/>{label}</button>)}</nav>
    <div className="fw-main"><div hidden={area!=="ideas"}><Ideas/></div><div hidden={area!=="resources"}><Resources openContacts={dest}/></div><div hidden={area!=="contacts"}><Contacts key={filter} filter={filter} change={setFilter}/></div><div hidden={area!=="sponsors"}><Sponsors/></div></div></fieldset>
    </div></div></section>;
}
