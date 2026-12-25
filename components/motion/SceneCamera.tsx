"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import s from "./scenes.module.css";

// Une scène = un « monde » en pixels fixes (la vraie interface d'Hybana, redessinée en HTML)
// et une caméra qui va d'un cadre à l'autre. Seule la caméra bouge à chaque image (un transform),
// le reste suit `etape` avec des transitions CSS.
// Zoom à vitesse visuelle constante : d'après `logMix` de cinetic (licence MIT, voir LICENCES.md).

export type Cadre = [x: number, y: number, largeur: number, hauteur: number];
export type Plan = { t: number; duree?: number; pc: Cadre; tel: Cadre };
type Vue = { cx: number; cy: number; z: number };

const depart = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);

function cadrer([x, y, l, h]: Cadre, largeur: number, hauteur: number): Vue {
  return { cx: x + l / 2, cy: y + h / 2, z: Math.min(largeur / l, hauteur / h) };
}

function entre(a: Vue, b: Vue, p: number): Vue {
  const z = a.z * (b.z / a.z) ** p;
  const q = Math.abs(a.z - b.z) < 0.01 ? p : (1 / a.z - 1 / z) / (1 / a.z - 1 / b.z);
  return { cx: a.cx + (b.cx - a.cx) * q, cy: a.cy + (b.cy - a.cy) * q, z };
}

export default function SceneCamera({ titre, monde, etapes, plans, duree, children }: {
  /** Ce que montre la scène, pour les lecteurs d'écran. */
  titre: string;
  monde: [number, number];
  /** Secondes où l'interface change d'état. */
  etapes: number[];
  plans: Plan[];
  duree: number;
  children: (etape: number, joue: boolean) => ReactNode;
}) {
  const cadre = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLDivElement>(null);
  const temps = useRef(0);
  const [etape, setEtape] = useState(0);
  const [tour, setTour] = useState(0);
  const [visible, setVisible] = useState(false);
  const [pause, setPause] = useState(false);
  const [reduit, setReduit] = useState(false);
  const joue = visible && !pause && !reduit;

  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lire = () => setReduit(pref.matches);
    lire();
    pref.addEventListener("change", lire);
    let dedans = false;
    const voir = () => setVisible(dedans && !document.hidden);
    const oeil = new IntersectionObserver(([e]) => { dedans = e.isIntersecting; voir(); }, { threshold: 0.35 });
    oeil.observe(cadre.current!);
    document.addEventListener("visibilitychange", voir);
    return () => { pref.removeEventListener("change", lire); oeil.disconnect(); document.removeEventListener("visibilitychange", voir); };
  }, []);

  useEffect(() => {
    const boite = cadre.current!;
    let l = boite.clientWidth, h = boite.clientHeight, image = 0, avant = 0;
    const poser = () => {
      const t = reduit ? duree : temps.current;
      const cle = l < 480 ? "tel" : "pc";
      let i = 0;
      while (i < plans.length - 1 && plans[i + 1].t <= t) i++;
      const but = cadrer(plans[i][cle], l, h);
      const p = i === 0 ? 1 : Math.min(1, (t - plans[i].t) / (plans[i].duree ?? 1.2));
      const v = p >= 1 ? but : entre(cadrer(plans[i - 1][cle], l, h), but, depart(p));
      toile.current!.style.transform = `translate(${l / 2 - v.cx * v.z}px, ${h / 2 - v.cy * v.z}px) scale(${v.z})`;
      setEtape(reduit ? etapes.length : etapes.filter(e => e <= t).length);
    };
    const mesure = new ResizeObserver(() => { l = boite.clientWidth; h = boite.clientHeight; poser(); });
    mesure.observe(boite);
    const tic = (maintenant: number) => {
      temps.current += avant ? Math.min(0.1, (maintenant - avant) / 1000) : 0;
      avant = maintenant;
      if (temps.current >= duree) { temps.current = 0; setTour(n => n + 1); }
      poser();
      image = requestAnimationFrame(tic);
    };
    poser();
    if (joue) image = requestAnimationFrame(tic);
    return () => { cancelAnimationFrame(image); mesure.disconnect(); };
    // etapes, plans et duree sont des constantes de module.
  }, [joue, reduit, duree, etapes, plans]);

  return <div ref={cadre} className={`story-window ${s.cadre}`} data-anime={!reduit}>
    <p className="sr-only">{titre}</p>
    <div ref={toile} key={tour} className={s.toile} style={{ width: monde[0], height: monde[1] }} aria-hidden="true" inert>
      {children(etape, joue)}
    </div>
    {!reduit && <button type="button" className={s.pause} onClick={() => setPause(p => !p)} aria-label={pause ? "Reprendre l’animation" : "Mettre l’animation en pause"}>
      {pause ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </button>}
  </div>;
}

/** Souris : x et y n'ont pas la même courbe, le trajet s'arrondit. `clic` change à chaque clic. */
export function Souris({ x, y, clic = 0, cache = false }: { x: number; y: number; clic?: number; cache?: boolean }) {
  return <div className={s.sourisX} style={{ transform: `translateX(${x}px)`, opacity: cache ? 0 : 1 }}>
    <div className={s.sourisY} style={{ transform: `translateY(${y}px)` }}>
      {clic > 0 && <i key={clic} className={s.clic} />}
      <svg key={`s${clic}`} className={clic ? s.appui : undefined} viewBox="0 0 24 24" width="34" height="34"><path d="M5 3l14 8-6.2 1.4L9.6 18z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    </div>
  </div>;
}

export function Reseau({ nom, taille = 22 }: { nom: "linkedin" | "instagram" | "facebook"; taille?: number }) {
  return <img src={`/demo/hero/networks/${nom}.png`} width={taille} height={taille} alt="" loading="lazy" />;
}
