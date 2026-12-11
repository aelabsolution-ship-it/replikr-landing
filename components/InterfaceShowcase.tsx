"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, CalendarDays, Check, CheckCheck, CircleCheck, FileImage, Image as ImageIcon, Layers, Link2, MessageSquareText, Pause, Play, RotateCcw, Scissors, Send } from "lucide-react";

const steps = [
  { id: "creer", label: "Crée", title: "Pars de la conversation que tu as déjà.", benefit: "Ton IA connaît les exemples, le ton et le brief que tu lui as donnés. Demande-lui de déposer le texte et son visuel dans Hybana. Tu retrouves le brouillon prêt à relire.", view: "Brouillons" },
  { id: "editer", label: "Édite", title: "Coupe la vidéo. Ajuste sa miniature.", benefit: "Dans le Studio, compare deux versions, commente un passage précis et retire une longueur. Pour la miniature, déplace un titre ou ajoute une image en calque. Tu choisis ce que ton audience verra avant même de lancer la vidéo.", view: "Studio" },
  { id: "publier", label: "Publie", title: "Une version pour chaque réseau.", benefit: "Relis le texte et le visuel ensemble, choisis le compte et programme son créneau. Le calendrier te montre ce qui part, où et quand. Tu peux préparer toute ta semaine en une seule fois.", view: "Publications" },
  { id: "suivre", label: "Suis", title: "Quel post t’a apporté des prospects ?", benefit: "Les stats te disent où ton contenu est vu. Un lien suivi vers ta ressource te montre ensuite les clics et les inscriptions attribués à chaque publication. Tu sais quel sujet mérite une suite.", view: "Données" },
];
const infographic = "/demo/proof/nano-banana-3.png";
const cover = "/demo/proof/studio-cover.webp";
const number = (n: number) => n.toLocaleString("fr-FR");
const appUrl = process.env.NEXT_PUBLIC_HYBANA_APP_URL || "https://app.hybana.com";
const channels = [
  { name: "LinkedIn", caption: "Nano Banana 3 : cinq changements pour les équipes qui produisent des visuels.", day: "Jeu", hour: "9 h", logo: "linkedin" },
  { name: "Instagram", caption: "Modifier un seul objet sur une image ? Fais défiler les cinq nouveautés de Nano Banana 3.", day: "Ven", hour: "18 h", logo: "instagram" },
];
const durations = [1800, 2100, 2200, 2100];
type DemoProps = { beat: number; playing: boolean; manual: () => void };
function Network({name}: {name: string}) {
  return <img className="story-network" src={`/demo/hero/networks/${name}.png`} width="19" height="19" alt=""/>;
}

function Prepare({beat}: DemoProps) {
  return <div className="story-compose">
    <div className="story-chat"><h4><MessageSquareText/> Dans ton IA</h4>
      <p className="story-request">Reprends le ton de mon dernier post. Explique les cinq nouveautés de Nano Banana 3 et joins mon infographie.</p>
      <div className="story-file"><FileImage/><span>Nano Banana 3.png</span></div>
      <div className="story-route" aria-hidden="true"><Send/><i/><ArrowDownToLine/></div>
      <div className="story-receipt"><CheckCheck/> Brouillon reçu</div>
    </div>
    <div className="story-desk"><div className="story-draft">
      <div className="story-draft-head"><Network name="linkedin"/><small>Brouillon LinkedIn</small></div>
      <img className="story-paper" src={infographic} alt="Infographie Nano Banana 3 et ses cinq nouveautés" width="800" height="1000" loading="lazy"/>
      <div className="story-draft-title"><strong>Nano Banana 3 : ce qui change</strong></div>
    </div><span className="story-delivered" data-visible={beat >= 3}><CircleCheck/> Prêt à relire</span></div>
  </div>;
}

function Studio({beat,playing,manual}: DemoProps) {
  const [picked,setPicked] = useState<{image:boolean;cut:boolean;right:boolean} | null>(null);
  const state = picked ?? {image:beat>=2,cut:beat>=1,right:beat>=3};
  const {image,cut,right}=state;
  const video=useRef<HTMLVideoElement>(null);
  const [started,setStarted]=useState(false);
  const [second,setSecond]=useState(12);
  useEffect(()=>{
    const film=video.current;
    if (!film) return;
    if (!playing || image) { film.pause(); return; }
    setStarted(true);
    function run() {
      if (!film) return;
      film.currentTime=cut ? 8 : 0;
      void film.play().catch(()=>{});
    }
    if (film.readyState>=1) run();
    else film.addEventListener("loadedmetadata",run,{once:true});
    return ()=>{film.removeEventListener("loadedmetadata",run);film.pause();};
  },[playing,cut,image]);
  const change=(patch:Partial<typeof state>)=>{manual();setPicked({...state,...patch});};
  return <div className="story-editor">
    <div className="story-toolbar"><div className="story-switch" aria-label="Mode du Studio">
      <button aria-pressed={!image} onClick={()=>change({image:false})}><Scissors/>Montage</button>
      <button aria-pressed={image} onClick={()=>change({image:true})}><ImageIcon/>Miniature</button>
    </div></div>
    <div className="story-film">
      <video ref={video} poster={cover} src={started || playing ? "/demo/proof/studio-review.mp4" : undefined} preload="metadata" muted playsInline onTimeUpdate={event=>setSecond(9+Math.floor(event.currentTarget.currentTime))} aria-label="Extrait du film de présentation" style={{visibility:image?"hidden":"visible"}}/>
      {image && <><img className="story-cover" src={cover} alt="Miniature du film de présentation"/><div className={"story-layer"+(right?" right":"")}><i/><i/><i/><i/>Dans les coulisses<br/>de Hybana</div></>}
      {!image && <span className="story-time">00:{String(second).padStart(2,"0")} / {cut?"00:59":"01:04"}</span>}
    </div>
    <div className="story-editor-base">
      {image ? <div className="story-layer-track"><Layers/> <span>Titre de la miniature</span><i>Aa</i></div> :
        <div className={"story-timeline"+(cut?" cut":"")} aria-label="Passage sélectionné dans la vidéo"><i/><em/></div>}
      <div className="story-edit-action"><span>{image?"Calque de texte":cut?"5 secondes retirées":"Passage de 00:12 à 00:17"}</span>
        {image?<button onClick={()=>change({right:!right})}>Placer à {right?"gauche":"droite"}</button>:<button onClick={()=>change({cut:!cut})}>{cut?"Annuler la coupe":"Retirer le passage"}</button>}
      </div>
    </div>
  </div>;
}

function Publish({beat,manual}: DemoProps) {
  const [picked,setPicked]=useState<{index:number;scheduled:boolean[]} | null>(null);
  const {index,scheduled}=picked ?? {index:beat>=2?1:0,scheduled:[beat>=1,beat>=3]};
  const c=channels[index];
  return <div className="story-publish">
    <div className="story-post"><div className="story-switch" aria-label="Version de la publication">
      {channels.map((item,i)=><button key={item.name} aria-pressed={i===index} onClick={()=>{manual();setPicked({index:i,scheduled});}}><Network name={item.logo}/>{item.name}</button>)}
      </div><div className="story-proof" key={c.name}><img src={infographic} alt="Visuel joint à la publication" width="800" height="1000" loading="lazy"/><p>{c.caption}</p></div>
    </div>
    <div className="story-agenda"><h4><CalendarDays/> Calendrier</h4><div className="story-agenda-date">12 et 13 novembre</div>
      {channels.map((item,i)=><div key={item.name} data-booked={scheduled[i]} className={"story-agenda-row"+(index===i?" active":"")}>
        <time>{item.day}<b>{12+i}</b></time><span><strong>{item.name}</strong>{item.hour} · {scheduled[i]?"Programmé":"À programmer"}</span>
        {scheduled[i]&&<Check size={16}/>}</div>)}
      <button className="story-schedule" onClick={()=>{manual();setPicked({index,scheduled:scheduled.map((v,i)=>i===index?!v:v)});}}>{scheduled[index]?"Annuler la programmation":"Programmer sur "+c.name}</button>
      <span className="story-feedback">{scheduled[index]?"Publication programmée":"Créneau choisi"} · {c.day.toLowerCase()} {c.hour}</span>
    </div>
  </div>;
}

const weeks=[24600,31800,39700,52500];
const results=[
  {net:"LinkedIn",views:84300,clicks:1690,leads:248}, {net:"Instagram",views:41600,clicks:630,leads:87}, {net:"Facebook",views:22700,clicks:140,leads:35},
];
const totals=results.reduce((a,r)=>({views:a.views+r.views,clicks:a.clicks+r.clicks,leads:a.leads+r.leads}),{views:0,clicks:0,leads:0});
function Metric({value,animate}: {value:number;animate:boolean}) {
  const [display,setDisplay]=useState(value);
  useEffect(()=>{
    if(!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches){setDisplay(value);return;}
    let frame=0;
    const start=performance.now();
    const draw=(now:number)=>{
      const progress=Math.min(1,(now-start)/820);
      setDisplay(Math.round(value*(1-(1-progress)**3)));
      if(progress<1)frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(frame);
  },[value,animate]);
  return <strong aria-label={number(value)}><span aria-hidden="true">{number(display)}</span></strong>;
}
function Data({beat,playing}: DemoProps) {
  return <div className="story-report"><header><h4>Du post au prospect</h4><small>Novembre · Données illustratives</small></header>
    <div className="story-kpis">{[["Vues",totals.views],["Clics suivis",totals.clicks],["Inscriptions",totals.leads]].map(([label,n],i)=><div key={label} data-focused={Math.min(beat,2)===i}><small>{label}</small><Metric value={Number(n)} animate={playing && beat===i}/></div>)}</div>
    <div className="story-chart"><div className="story-plot" role="img" aria-label={"Vues par semaine : "+weeks.map(number).join(", ")}>
      <svg viewBox="0 0 400 98" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="story-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b6a4ff" stopOpacity=".4"/><stop offset="1" stopColor="#b6a4ff" stopOpacity=".02"/></linearGradient></defs>
        <path className="story-area" fill="url(#story-fill)" d="M2 80 C58 80 90 65 134 61 S219 48 266 42 S350 20 398 7 V98 H2Z"/>
        <path className="story-line" pathLength="1" d="M2 80 C58 80 90 65 134 61 S219 48 266 42 S350 20 398 7"/>
      </svg></div><div className="story-axis">{weeks.map((n,i)=><span key={n}>Sem. {i+1}<b>{number(n)}</b></span>)}</div></div>
    <div className="story-attribution"><Link2/>Guide Nano Banana<ArrowUpRight/></div>
    <table><thead><tr><th>Réseau</th><th>Vues</th><th>Clics</th><th>Inscrits</th></tr></thead><tbody>{results.map(r=><tr key={r.net}><th><Network name={r.net.toLowerCase()}/>{r.net}</th><td>{number(r.views)}</td><td>{number(r.clicks)}</td><td>{r.leads}</td></tr>)}</tbody></table>
  </div>;
}

const demos=[Prepare,Studio,Publish,Data];
function Scene({index}: {index:number}) {
  const frame=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [beat,setBeat]=useState(0);
  const [mode,setMode]=useState<"auto"|"paused"|"manual"|"done">("auto");
  const [take,setTake]=useState(0);
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(preference.matches);
    sync(); preference.addEventListener("change",sync);
    const node=frame.current;
    if (!node) return;
    let intersecting=false;
    const syncVisible=()=>setVisible(intersecting && !document.hidden);
    const observer=new IntersectionObserver(([entry])=>{intersecting=entry.isIntersecting;syncVisible();},{rootMargin:"-13% 0px -15% 0px"});
    observer.observe(node);
    document.addEventListener("visibilitychange",syncVisible);
    return ()=>{observer.disconnect();preference.removeEventListener("change",sync);document.removeEventListener("visibilitychange",syncVisible);};
  },[]);
  const playing=visible && mode==="auto" && (!reduced || take>0);
  useEffect(()=>{
    if(!playing) return;
    const timer=window.setTimeout(()=>{if(beat===3)setMode("done");else setBeat(beat+1);},durations[beat]);
    return ()=>window.clearTimeout(timer);
  },[playing,beat]);
  const replay=mode==="done" || mode==="manual" || (reduced && take===0);
  const control=replay?"Rejouer":mode==="paused"?"Reprendre":"Pause";
  function act(){
    if(replay){setBeat(0);setTake(v=>v+1);setMode("auto");}
    else setMode(mode==="paused"?"auto":"paused");
  }
  const Demo=demos[index];
  const shown=reduced && take===0 && mode!=="manual"?3:beat;
  return <div ref={frame} className="story-window" data-beat={shown} data-running={playing} data-state={mode} data-started={visible || beat>0}>
    <div className="story-brand"><img src="/logo.png" width="21" height="21" alt=""/>HYBANA<span>{steps[index].view}</span>
      <button type="button" className="story-control" onClick={act} title={control+" la démonstration"} aria-label={control+" la démonstration "+steps[index].label}>{replay?<RotateCcw/>:mode==="paused"?<Play/>:<Pause/>}</button></div>
    <Demo key={take} beat={shown} playing={playing} manual={()=>{setBeat(shown);setMode("manual");}}/>
  </div>;
}

export default function InterfaceShowcase() {
  const root=useRef<HTMLElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const host=root.current;
    if (!host) return;
    const articles=Array.from(host.querySelectorAll<HTMLElement>(".story-step"));
    const header=document.querySelector<HTMLElement>("#header");
    let raf=0;
    function measure(){
      raf=0;
      const top=Math.max(0,header?.getBoundingClientRect().bottom ?? 60);
      host!.style.setProperty("--story-top",top+"px");
      const line=top+Math.min(window.innerHeight*.31,240);
      let current=0;
      articles.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line+1)current=i;});
      const rect=articles[current].getBoundingClientRect();
      const p=Math.max(0,Math.min(1,(line-rect.top)/Math.max(1,rect.height)));
      host!.style.setProperty("--story-progress",String((current+p)/articles.length));
      setActive(current);
    }
    const queue=()=>{if(!raf)raf=window.requestAnimationFrame(measure);};
    measure();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);
    const resize=new ResizeObserver(queue);resize.observe(host);if(header)resize.observe(header);
    return ()=>{resize.disconnect();window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);window.cancelAnimationFrame(raf);};
  },[]);
  return <section className="hyb-story" id="comment" ref={root} aria-label="Comment fonctionne Hybana">
    <div className="oi-wide"><nav className="story-nav" aria-label="Étapes de la démonstration">{steps.map((s,i)=><a key={s.id} href={"#"+s.id} aria-current={active===i?"step":undefined}><span>0{i+1}</span>{s.label}</a>)}<i aria-hidden="true"/></nav>
      {steps.map((s,index)=><article className="story-step" key={s.id} id={s.id}><header className="story-intro">
        <div className="story-index"><span>0{index+1}</span>{s.label}</div><h2>{s.title}</h2><p>{s.benefit}</p></header>
        <Scene index={index}/></article>)}
      <a className="btn btn--primary btn--lg" href={appUrl}>Créer mon espace Hybana <span aria-hidden="true">→</span></a>
    </div>
  </section>;
}
