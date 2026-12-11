"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowRight, Check, ChevronRight, Clapperboard, Link2, Plus, Search, X } from "lucide-react";

const compactQuery = "(max-width: 700px)";

function FeatureBlock({id, title, preview, children}:{
  id:string; title:string; preview:ReactNode; children:ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=panel.current!;
    const size=window.matchMedia(compactQuery);
    function adapt() {
      if (size.matches) node.setAttribute("popover","auto");
      else {
        if (node.matches(":popover-open")) node.hidePopover();
        node.removeAttribute("popover");
      }
    }
    adapt();
    size.addEventListener("change",adapt);
    return ()=>size.removeEventListener("change",adapt);
  },[]);
  return <article className="fw-block" aria-label={title}>
    <button className="fw-tile" aria-label={"Ouvrir "+title} aria-controls={id} onClick={()=>panel.current?.showPopover()}>
      <span className="fw-tile-title">{title}<ChevronRight/></span>
      <span className="fw-tile-art" aria-hidden="true">{preview}</span>
    </button>
    <div className="fw-panel" ref={panel} id={id} role="region" aria-label={title} tabIndex={-1}>
      <button className="fw-panel-close" aria-label={"Fermer "+title} onClick={()=>panel.current?.hidePopover()}><X/></button>
      {children}
    </div>
  </article>;
}
const guides = [
  { id: "10tipsclaude", title: "10 fonctions cachées de Claude" },
  { id: "proteger-ses-donnees-ia", title: "Protéger ses données en utilisant l’IA" },
  { id: "guide-nano-banana-3", title: "Bien utiliser Nano Banana 3" },
];
const contacts = [
  ["Léa", "lea@example.org", 0, "LinkedIn", "Les réglages de Claude", "2026-12-11"],
  ["Sam", "sam@example.org", 1, "YouTube", "Une IA sur mon PC", "2026-12-11"],
  ["Alix", "alix@example.org", 2, "Instagram", "Tester Nano Banana 3", "2026-12-10"],
  ["Noé", "noe@example.org", 1, "LinkedIn", "Garder ses données en local", "2026-12-09"],
  ["Camille", "camille@example.org", 2, "LinkedIn", "Créer un visuel avec Google", "2026-12-08"],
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
  return <FeatureBlock id="fw-notes" title="Carnet de tournage" preview={<span className="fw-mini-note"><b>{idea.title}</b><span>{idea.note}</span></span>}><header className="fw-heading"><div><h3>Carnet de tournage</h3></div><button onClick={add} className="fw-primary"><Plus/> Nouvelle idée</button></header>
    <div className="fw-split fw-notebook"><div className="fw-master"><label className="fw-search"><Search/><input aria-label="Rechercher une idée" value={query} onChange={e=>search(e.target.value)} placeholder="Rechercher une idée"/></label>
      <div className="fw-rows">{filtered.map(i=><button key={i.id} aria-pressed={i.id===active} onClick={()=>select(i.id)}><span><b>{i.title}</b><small>{i.related.length ? i.related.length + (i.related.length === 1 ? " idée liée" : " idées liées") : "Brouillon"}</small></span><ChevronRight/></button>)}
      {!filtered.length && <p>Aucune idée trouvée.</p>}</div></div>
      <IdeaEditor key={idea.id} idea={idea} ideas={ideas} select={select} link={id=>setIdeas(ideas.map(i=>{
        if(i.id!==active && i.id!==id) return i;
        const other=i.id===active?id:active;
        return i.related.includes(other)?i:{...i,related:[...i.related,other]};
      }))} save={(title,note)=>setIdeas(ideas.map(i=>i.id===active ? {...i,title,note} : i))}/>
    </div></FeatureBlock>;
}
function IdeaEditor({idea,ideas,select,link,save}:{idea:Idea;ideas:Idea[];select:(id:number)=>void;link:(id:number)=>void;save:(title:string,note:string)=>void}) {
  const [title, setTitle]=useState(idea.title), [note,setNote]=useState(idea.note);
  const [connecting,setConnecting]=useState(false);
  const candidates=ideas.filter(i=>i.id!==idea.id && !idea.related.includes(i.id));
  const changed=title.trim()!==idea.title || note!==idea.note;
  const [saved, setSaved]=useState(false);
  return <form className="fw-editor" onSubmit={e=>{e.preventDefault();if(title.trim()){save(title.trim(),note);setTitle(title.trim());setSaved(true);}}}>
    <div className="fw-paper"><input className="fw-note-title" aria-label="Titre de l’idée" value={title} maxLength={120} required onChange={e=>setTitle(e.target.value)}/>
    <label className="fw-field"><textarea aria-label="Notes de tournage" placeholder="Angle, exemple, prochaine étape…" value={note} onChange={e=>setNote(e.target.value)} maxLength={16000}/></label></div>
    {!!idea.related.length && <div className="fw-links"><small>Idée liée</small>{idea.related.map(id=><button type="button" key={id} onClick={()=>select(id)}><Link2/>{ideas.find(i=>i.id===id)?.title}<ArrowRight/></button>)}</div>}
    {candidates.length>0 && <div className="fw-connect">{connecting
      ? <label className="fw-field">Relier une idée<select value="" onChange={e=>{if(e.target.value){link(Number(e.target.value));setConnecting(false);}}}><option value="">Choisir une idée</option>{candidates.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select></label>
      : <button type="button" className="fw-text-button" onClick={()=>setConnecting(true)}><Link2/> Relier une idée</button>}</div>}
    <div className="fw-actions"><span role="status">{changed ? "Modifications en cours" : saved ? "Note enregistrée" : ""}</span><button className="fw-subtle" disabled={!changed || !title.trim()}><Check/> Enregistrer</button></div>
  </form>;
}
function Resources({openContacts}:{openContacts:(id:string)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [picked,setPicked]=useState(0);
  const chosen=guides[picked];
  const title="Ressources et prospects";
  const count=contacts.filter(contact=>contact[2]===picked).length;
  return <FeatureBlock id="fw-resources" title={title} preview={<span className="fw-mini-books">{guides.map(g=><img key={g.id} src={"/demo/resources/"+g.id+".webp"} alt="" loading="lazy"/>)}</span>}>
    <header className="fw-heading"><div>
      <h3>{title}</h3>
      <p className="fw-resource-intro">Stocke tes guides dans Hybana et partage leur page de capture. Tu retrouves, pour chaque guide, les prospects qui ont laissé leur e-mail pour le recevoir.</p>
    </div></header>
    <div className="fw-guides">{guides.map((guide,index) =>
      <button key={guide.id} className="fw-cover" aria-label={"Ouvrir "+guide.title} onClick={()=>{
        setPicked(index);
        dialog.current?.showModal();
      }}>
        <img src={"/demo/resources/"+guide.id+".webp"} alt={guide.title} width="660" height="865" loading="lazy"/>
      </button>
    )}</div>
    <dialog className="fw-preview" ref={dialog} aria-labelledby="fw-preview-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}>
      <div><header><strong id="fw-preview-title">{chosen.title}</strong><button aria-label="Fermer l’aperçu" onClick={()=>dialog.current?.close()}><X/></button></header>
        <img src={"/demo/resources/"+chosen.id+".webp"} alt={chosen.title} width="660" height="865"/>
        <button className="fw-resource-contacts" onClick={()=>{dialog.current?.close();openContacts(chosen.id);}}>{count===1 ? "Voir le prospect" : "Voir les "+count+" prospects"} <ArrowRight/></button>
      </div>
    </dialog></FeatureBlock>;
}
const csvFields=["email","prenom","date","page","post_origine","reseau","consentement","texte_consentement","ressource_envoyee"];
function csvCell(value:string) {
  return /[;"\r\n]/.test(value) ? '"'+value.replaceAll('"','""')+'"' : value;
}
function Contacts({filter,change}:{filter:string;change:(s:string)=>void}) {
  const rows=contacts.filter(c=>!filter || guides[c[2]].id===filter);
  const [exported,setExported]=useState("");
  useEffect(()=>setExported(""),[filter]);
  const lines=[csvFields,...rows.map(([name,email,g,net,post,date])=>
    [email,name,date,guides[g].title,post,net,"oui","Recevoir le guide demandé","oui"]
  )].map(row=>row.map(csvCell).join(";"));
  const fileName="contacts-hybana-demo.csv";
  function download() {
    const url=URL.createObjectURL(new Blob(["\uFEFF",lines.join("\r\n"),"\r\n"],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");
    a.href=url; a.download=fileName; a.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    setExported(rows.length+" contacts exportés");
  }
  return <FeatureBlock id="fw-contacts" title="Export des contacts" preview={<span className="fw-mini-file"><b>contacts.csv</b><code>{lines.map(line=>line.split(";").slice(0,2).join(";")).join("\n")}</code></span>}>
    <header className="fw-heading"><h3>Export des contacts</h3><button className="fw-primary" onClick={download}><ArrowDownToLine/> Exporter en CSV</button></header>
    <div className="fw-file">
      <div className="fw-filter"><b>{fileName}</b><label>Ressource<select value={filter} onChange={e=>{change(e.target.value);setExported("");}}><option value="">Toutes les ressources</option>{guides.map(g=><option key={g.id} value={g.id}>{g.title}</option>)}</select></label></div>
      <div className="fw-csv-preview" tabIndex={0} role="region" aria-label="Contenu du fichier CSV"><pre>{lines.map((line,i)=><span key={i} data-line={i+1}>{line}{"\n"}</span>)}</pre></div>
      <footer>{rows.length} contacts <span>UTF-8 · Séparateur point-virgule</span></footer>
    </div>
    <small className="fw-status" role="status">{exported}</small></FeatureBlock>;
}
const stages=["Premier contact","En discussion","Signé","Livré","Payé","Perdu"];
const initialDeals=[
  {name:"NordVPN",logo:"nordvpn",stage:"En discussion",amount:2000,work:"Une intégration YouTube",date:"2026-12-15"},
  {name:"HOLY",logo:"holy",stage:"Signé",amount:1500,work:"Une vidéo courte",date:"2026-12-17"},
  {name:"Higgsfield",logo:"higgsfield",stage:"Livré",amount:2000,work:"Une démo vidéo",date:"2026-12-18"},
  {name:"Hostinger",logo:"hostinger",stage:"Payé",amount:1800,work:"Un tutoriel sponsorisé",date:"2026-12-10"},
];
const euros=(v:number)=>v.toLocaleString("fr-FR")+" €";
function Sponsors() {
  const [deals,setDeals]=useState(initialDeals),[active,select]=useState(0);
  const d=deals[active];
  function update(patch:Partial<typeof d>){setDeals(deals.map((v,i)=>i===active?{...v,...patch}:v));}
  return <FeatureBlock id="fw-sponsors" title="Partenariats" preview={<span className="fw-mini-deals">{deals.map(v=><span key={v.name}><img src={"/demo/partners/"+v.logo+".png"} alt=""/><b>{v.name}</b><em>{euros(v.amount)}</em></span>)}</span>}><header className="fw-heading"><div><h3>Partenariats</h3><small>Exemples de contrats</small></div><div className="fw-paid"><small>Encaissé en 2026</small><b>{euros(deals.reduce((sum,v)=>sum+(v.stage==="Payé"?v.amount:0),0))}</b></div></header>
    <div className="fw-split"><div className="fw-rows fw-deals">{deals.map((v,i)=><button key={v.name} aria-pressed={active===i} onClick={()=>select(i)}><img className="fw-brand" alt="" src={"/demo/partners/"+v.logo+".png"} width="32" height="32"/><span><b>{v.name}</b><small>{v.stage}</small></span><strong className="fw-amount">{euros(v.amount)}</strong></button>)}</div>
    <div className="fw-editor"><small>Fiche sponsor</small><h4>{d.name}</h4>
      <div className="fw-deliverable"><Clapperboard/><span><small>Livrable</small>{d.work}</span><b>{euros(d.amount)}</b></div>
      <label className="fw-field">Étape<select aria-label="Étape" value={d.stage} onChange={e=>update({stage:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
      <label className="fw-field">Prochaine relance<input type="date" value={d.date} onChange={e=>update({date:e.target.value})}/></label>
    </div></div></FeatureBlock>;
}
export default function FeatureWorkspace() {
  const [filter,setFilter]=useState("");
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  function openContacts(id:string) {
    setFilter(id);
    const panel=document.getElementById("fw-contacts");
    if (!panel) return;
    if (panel.hasAttribute("popover")) panel.showPopover();
    else panel.scrollIntoView({block:"center"});
    panel.focus({preventScroll:true});
  }
  return <section id="fonctionnalites" className="landing-extras" aria-labelledby="extras-title">
    <div className="oi-wide">
      <h2 id="extras-title">Les autres fonctionnalités</h2>
      <div className="fw-shell">
        <fieldset className="fw-layout" disabled={!ready} aria-label="Démos interactives Hybana">
          <div className="fw-grid">
            <Ideas/>
            <Resources openContacts={openContacts}/>
            <Contacts filter={filter} change={setFilter}/>
            <Sponsors/>
          </div>
        </fieldset>
      </div>
    </div>
  </section>;
}
