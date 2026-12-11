"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, CalendarDays, Check, CheckCheck, CircleCheck, FileImage, Image as ImageIcon, Link2, MessageSquareText, Scissors, Send } from "lucide-react";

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
type DemoProps = { beat: number; playing: boolean; manualMode:boolean; lap:number; manual: () => void };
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

const covers = [
  ["claude-code", "Claude Code : il bosse, pas moi"],
  ["claude-code-2", "Claude Code : vous l’utilisez mal"],
  ["gemini", "Gemini pour les entreprises"],
  ["nano-banana", "Nano Banana : la claque"],
  ["claude-code-3", "Claude Code : de deux heures à deux minutes"],
  ["tier-list", "Le classement des IA vidéo"],
  ["kling", "Kling 4.0"],
  ["duel-ia", "Duel des IA vidéo"],
] as const;
const coverSrc = (index:number) => "/demo/proof/covers/"+covers[index][0]+".webp";

function Studio({beat,playing,manual,manualMode,lap}: DemoProps) {
  const [picked,setPicked] = useState({image:false,cut:false,index:0});
  const state = manualMode ? picked : {image:beat>=2,cut:beat>=1,index:(lap*2+Math.max(0,beat-2))%covers.length};
  const {image,cut,index}=state;
  const film=useRef<HTMLVideoElement>(null);
  const [started,setStarted]=useState(false);
  const [time,setTime]=useState(0);
  useEffect(()=>{
    const video=film.current;
    if(!video || !playing || image) return;
    setStarted(true);
    function run(){
      if(!video) return;
      video.currentTime=cut ? 8 : 0;
      void video.play().catch(()=>{});
    }
    if(video.readyState>=1) run();
    else video.addEventListener("loadedmetadata",run,{once:true});
    return ()=>{video.removeEventListener("loadedmetadata",run);video.pause();};
  },[playing,cut,image]);
  const change=(patch:Partial<typeof state>)=>{setPicked({...state,...patch});manual();};
  const seek=(at:number)=>{
    change({image:false});
    setStarted(true);
    if(film.current) film.current.currentTime=at;
    setTime(at);
  };
  return <div className="story-editor">
    <div className="story-monitor">
      <div className="story-toolbar"><div className="story-switch" aria-label="Mode du Studio">
        <button aria-pressed={!image} onClick={()=>change({image:false})}><Scissors/>Montage</button>
        <button aria-pressed={image} onClick={()=>change({image:true})}><ImageIcon/>Miniatures</button>
      </div></div>
      <div className="story-film">
        <video ref={film} poster={cover} src={started || playing ? "/demo/proof/studio-review.mp4" : undefined} preload="metadata" muted playsInline onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} aria-label="Extrait du film de présentation" style={{visibility:image?"hidden":"visible"}}/>
        {image ? <img key={index} className="story-cover" src={coverSrc(index)} alt={covers[index][1]}/> : <span className="story-time">00:{String(9+Math.floor(time)).padStart(2,"0")}</span>}
      </div></div>

    <div className="story-editor-base">
      <div className="story-time-ruler" aria-hidden="true">{[9,12,15,18,21].map(t=><span key={t}>00:{String(t).padStart(2,"0")}</span>)}</div>
      <div className={"story-sequence"+(cut?" is-cut":"")} aria-label="Timeline du montage">
        <div className="story-filmstrip"/><div className="story-wave"/><i className="story-region"/><i className="story-playhead" style={{left:Math.min(99.6,time/12*100)+"%"}}/>
        <input aria-label="Position dans l’extrait" type="range" min="0" max="11.95" step=".05" value={Math.min(time,11.95)} onChange={e=>seek(Number(e.target.value))}/>
      </div>
      <div className="story-edit-action"><span>{cut?"5 secondes retirées":"Passage de 00:12 à 00:17"}</span><button onClick={()=>change({cut:!cut,image:false})}>{cut?"Annuler la coupe":"Retirer le passage"}</button></div>
    </div>
      <aside className="story-gallery" aria-label="Galerie de miniatures"><h4>Miniatures <small>{covers.length}</small></h4>
        <div>{covers.map(([slug,title],i)=><button key={slug} onClick={()=>change({index:i,image:true})} type="button" aria-label={title} aria-pressed={image && index===i}>
          <img src={coverSrc(i)} width="160" height="90" loading="lazy" alt=""/>
        </button>)}</div>
      </aside>
  </div>;
}


function Publish({beat,manual,manualMode}: DemoProps) {
  const [picked,setPicked]=useState<{index:number;scheduled:boolean[]} | null>(null);
  const {index,scheduled}=manualMode && picked ? picked : {index:beat>=2?1:0,scheduled:[beat>=1,beat>=3]};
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
  const [tick,setTick]=useState(0);
  const [manualMode,setManualMode]=useState(false);
  const [interactions,setInteractions]=useState(0);
  const beat=tick%4;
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
  const playing=visible && !manualMode && !reduced;
  const duration=index===1 ? [3000,3500,2800,2800][beat] : durations[beat];
  useEffect(()=>{
    if(!playing) return;
    const timer=window.setTimeout(()=>setTick(t=>t+1),duration);
    return ()=>window.clearTimeout(timer);
  },[playing,tick,duration]);
  useEffect(()=>{
    if(!manualMode || !visible || reduced) return;
    const timer=window.setTimeout(()=>{setManualMode(false);setTick(0);},8000);
    return ()=>window.clearTimeout(timer);
  },[interactions,manualMode,visible,reduced]);
  const Demo=demos[index];
  return <div ref={frame} className="story-window" data-beat={reduced?3:beat} data-running={playing}>
    <div className="story-brand"><img src="/logo.png" width="21" height="21" alt=""/>HYBANA<span>{steps[index].view}</span></div>
    <Demo beat={reduced?3:beat} lap={Math.floor(tick/4)} playing={playing} manualMode={manualMode} manual={()=>{setManualMode(true);setInteractions(n=>n+1);}}/>
  </div>;
}

export default function InterfaceShowcase() {
  const chapters=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const host=chapters.current;
    if(!host) return;
    const dots=Array.from(host.querySelectorAll<HTMLElement>(".story-dot"));
    const rail=host.querySelector<HTMLElement>(".story-rail");
    if(!rail || dots.length<2) return;
    let frame=0;
    function measure(){
      frame=0;
      const first=dots[0].getBoundingClientRect();
      const last=dots[dots.length-1].getBoundingClientRect();
      const start=first.top+first.height/2;
      const length=Math.max(1,last.top+last.height/2-start);
      const mark=window.innerHeight*.5;
      rail!.style.top=start-host!.getBoundingClientRect().top+"px";
      rail!.style.height=length+"px";
      rail!.style.setProperty("--filled",String(Math.max(0,Math.min(1,(mark-start)/length))));
      dots.forEach(dot=>{const r=dot.getBoundingClientRect();dot.dataset.reached=String(r.top+r.height/2<=mark);});
    }
    const queue=()=>{if(!frame)frame=requestAnimationFrame(measure);};
    measure();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);
    const observer=new ResizeObserver(queue);observer.observe(host);
    return ()=>{observer.disconnect();window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);cancelAnimationFrame(frame);};
  },[]);
  return <section className="hyb-story" id="comment" aria-label="Comment fonctionne Hybana">
    <div className="oi-wide"><div className="story-chapters" ref={chapters}><div className="story-rail" aria-hidden="true"><i/></div>
      {steps.map((s,index)=><article className="story-step" key={s.id} id={s.id}><i className="story-dot" aria-hidden="true"/><header className="story-intro">
        <div className="story-index"><span>0{index+1}</span>{s.label}</div><h2>{s.title}</h2><p>{s.benefit}</p></header>
        <Scene index={index}/></article>)}</div>
      <a className="btn btn--primary btn--lg" href={appUrl}>Créer mon espace Hybana <span aria-hidden="true">→</span></a>
    </div>
  </section>;
}
