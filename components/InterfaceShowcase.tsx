"use client";

import { useEffect, useRef, useState } from "react";
import ClaudeConversation from "./ClaudeConversation";
import { ArrowDownToLine, ArrowUpRight, CalendarDays, Check, CheckCheck, CircleCheck, FileImage, Image as ImageIcon, Link2, MessageSquareText, Scissors, Send } from "lucide-react";

const steps = [
  { id: "creer", label: "Crée", title: "Pars de la conversation que tu as déjà.", benefit: "Ton IA connaît les exemples, le ton et le brief que tu lui as donnés. Demande-lui de déposer le texte et son visuel dans Hybana. Tu retrouves le brouillon prêt à relire.", view: "Brouillons" },
  { id: "editer", label: "Édite", title: "Coupe la vidéo. Ajuste sa miniature.", benefit: "Dans le Studio, compare deux versions, commente un passage précis et retire une longueur. Pour la miniature, déplace un titre ou ajoute une image en calque. Tu choisis ce que ton audience verra avant même de lancer la vidéo.", view: "Studio" },
  { id: "publier", label: "Publie", title: "Programme ta semaine sur tes réseaux.", benefit: "Relis le texte et le visuel ensemble, choisis le compte et programme son créneau. Le calendrier te montre ce qui part, où et quand. Tu peux préparer toute ta semaine en une seule fois.", view: "Publications" },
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
  ["kortex-cerveau", "Kortex : un seul cerveau"],
  ["cowork-chat", "Le chat a disparu"],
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


function WeekPreview({playing}: {playing:boolean}) {
  const film=useRef<HTMLVideoElement>(null);
  const [compact,setCompact]=useState<boolean|null>(null);
  useEffect(()=>{
    const query=window.matchMedia("(max-width:600px)");
    const change=()=>setCompact(query.matches);
    change();query.addEventListener("change",change);
    return ()=>query.removeEventListener("change",change);
  },[]);
  useEffect(()=>{
    const video=film.current;
    if(!video || compact===null || !playing)return;
    const source=compact?"/videos/etape3_m.mp4":"/demo/proof/week-desktop.mp4";
    if(video.getAttribute("src")!==source)video.src=source;
    void video.play().catch(()=>{});
    return ()=>video.pause();
  },[playing,compact]);
  return <video className="story-week" ref={film} width={compact?1080:1440} height={compact?1080:900}
    muted loop playsInline preload="none" poster={compact?"/demo/proof/week-mobile.webp":"/demo/proof/week-desktop.webp"}
    aria-label="Treize publications se placent dans le calendrier de la semaine puis sont réparties sur sept réseaux."/>;
}


function Publish(props: DemoProps) {
  const [versions,setVersions]=useState(false);
  return <>
    <div hidden={versions}><WeekPreview playing={props.playing && !versions}/></div>
    {versions && <PublishVariants {...props}/>}
    <button className="story-week-switch" type="button" aria-expanded={versions} onClick={()=>setVersions(v=>!v)}>
      {versions?"Revoir le calendrier":"Adapter un post par réseau"} <span aria-hidden="true">→</span>
    </button>
  </>;
}

function PublishVariants({beat,manual,manualMode}: DemoProps) {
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
const weeklyCurve = "M2 80 C58 80 90 65 134 61 S219 48 266 42 S350 20 398 7";

function Data({beat,playing}: DemoProps) {
  return <div className="story-report"><header><h4>Du post au prospect</h4><small>Novembre · Données illustratives</small></header>
    <div className="story-kpis">{[["Vues",totals.views],["Clics suivis",totals.clicks],["Inscriptions",totals.leads]].map(([label,n],i)=><div key={label} data-focused={Math.min(beat,2)===i}><small>{label}</small><Metric value={Number(n)} animate={playing && beat===i}/></div>)}</div>
    <div className="story-chart"><div className="story-plot" role="img" aria-label={"Vues par semaine : "+weeks.map(number).join(", ")}>
      <svg viewBox="0 0 400 98" preserveAspectRatio="none" aria-hidden="true">
        <path className="story-line story-line-guide" d={weeklyCurve} />
      </svg>
      <div className="story-plot-reveal" aria-hidden="true">
        <svg viewBox="0 0 400 98" preserveAspectRatio="none">
          <defs><linearGradient id="story-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b6a4ff" stopOpacity=".4"/><stop offset="1" stopColor="#b6a4ff" stopOpacity=".02"/></linearGradient></defs>
          <path fill="url(#story-fill)" d={weeklyCurve + " V98 H2 Z"} />
          <path className="story-line" d={weeklyCurve} />
        </svg>
      </div></div><div className="story-axis">{weeks.map((n,i)=><span key={n}>Sem. {i+1}<b>{number(n)}</b></span>)}</div></div>
    <div className="story-attribution"><Link2/>Guide Nano Banana<ArrowUpRight/></div>
    <table><thead><tr><th>Réseau</th><th>Vues</th><th>Clics</th><th>Inscrits</th></tr></thead><tbody>{results.map(r=><tr key={r.net}><th><Network name={r.net.toLowerCase()}/>{r.net}</th><td>{number(r.views)}</td><td>{number(r.clicks)}</td><td>{r.leads}</td></tr>)}</tbody></table>
  </div>;
}

const demos=[Prepare,Studio,Publish,Data];
function Scene({index}: {index:number | "conversation"}) {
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
  const duration = index === "conversation" ? [4500, 3400, 3600, 4600][beat] : index === 1 ? [3000, 3500, 2800, 2800][beat] : durations[beat];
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
  if (index === "conversation") {
    return <div ref={frame} className="story-window" data-running={playing}>
      <ClaudeConversation beat={reduced ? 3 : beat} playing={playing} infographic="/demo/proof/nano-banana-3.webp" />
    </div>;
  }
  const Demo=demos[index];
  return <div ref={frame} className="story-window" data-beat={reduced?3:beat} data-running={playing}>
    <div className="story-brand"><img src="/logo.png" width="21" height="21" alt=""/>HYBANA<span>{steps[index].view}</span></div>
    <Demo beat={reduced?3:beat} lap={Math.floor(tick/4)} playing={playing} manualMode={manualMode} manual={()=>{setManualMode(true);setInteractions(n=>n+1);}}/>
  </div>;
}

export function WorkflowOverview() {
  return <section id="du-concret" className="landing-workflow" aria-labelledby="workflow-title">
    <div className="oi-wide landing-workflow__grid">
      <div className="landing-workflow__copy">
        <h2 id="workflow-title">Ce que ça fait</h2>
        <p className="workflow-headline">Tu crées avec ton IA.<br />Tu finalises et publies avec Hybana.</p>
        <p>Sur ton IA, prépare ton contenu avec les exemples et le ton que tu utilises déjà. Ici, une infographie prend forme dans la conversation. Quand elle te plaît, indique à ton IA sur quels réseaux la partager.</p>
        <p>Hybana publie sur tes comptes connectés. Tu peux aussi retoucher ton visuel dans le Studio, choisir un créneau et suivre les clics et les inscriptions que ton post apporte.</p>
      </div>
      <Scene index="conversation" />
    </div>
  </section>;
}

export default function InterfaceShowcase({cta}: {cta?: {href: string; label: string}} = {}) {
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
      const bounds=host!.getBoundingClientRect();
      const start=first.top+first.height/2;
      const length=Math.max(1,bounds.bottom-start);
      const mark=window.innerHeight*(window.innerWidth <= 1000 ? 0.60 : 0.34);
      rail!.style.top=start-bounds.top+"px";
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
      {steps.map((s,index)=><article className="story-step" key={s.id} id={s.id}><div className="story-label"><i className="story-dot" aria-hidden="true"/><strong>0{index+1} · {s.label}</strong></div>
        <header className="story-intro"><h2>{s.title}</h2><p>{s.benefit}</p></header>
        <Scene index={index}/>{s.id==="publier" && <div className="story-networks" role="img" aria-label="Réseaux couverts : LinkedIn, Instagram, X, Threads, TikTok, YouTube et Facebook">
                    <svg viewBox="0 0 24 24" fill="#0A66C2"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    <svg viewBox="0 0 24 24"><title>Instagram</title><path fill="#E4405F" d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/></svg>
                    <svg viewBox="0 0 24 24" fill="#ededed"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                    <svg viewBox="0 0 24 24" fill="#ededed"><title>Threads</title><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>
                    <svg viewBox="0 0 24 24" fill="#ededed"><title>TikTok</title><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                    <svg viewBox="0 0 24 24" fill="#FF0000"><title>YouTube</title><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <svg viewBox="0 0 24 24" fill="#0866FF"><title>Facebook</title><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>}</article>)}</div>
      <div className="story-outro">
        <a className="btn btn--primary btn--lg" href={cta?.href ?? appUrl}>{cta?.label ?? "Créer mon espace Hybana"} <span aria-hidden="true">→</span></a></div>
    </div>
  </section>;
}
