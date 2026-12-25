"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, Bell, Download, Grid2x2, Images, Mic, Play, Scissors, Trash2 } from "lucide-react";
import SceneCamera, { Souris, type Plan } from "./SceneCamera";
import s from "./scenes.module.css";

const etapes = [1.6, 2.5, 3.4, 5.6, 7.7, 8.8, 10.7, 11.7];
const TOUT: Plan["pc"] = [0, 0, 1400, 830];
const plans: Plan[] = [
  { t: 0, pc: TOUT, tel: [150, 60, 660, 792] },
  { t: 0.9, duree: 1.2, pc: [0, 430, 640, 400], tel: [6, 340, 490, 500] },
  { t: 4.5, duree: 1.2, pc: [30, 60, 840, 577], tel: [30, 60, 490, 588] },
  { t: 6.6, duree: 1.1, pc: [560, 40, 840, 577], tel: [980, 62, 420, 480] },
  { t: 10.4, duree: 1.2, pc: TOUT, tel: [980, 40, 420, 500] },
  { t: 12.2, duree: 1.2, pc: TOUT, tel: [60, 40, 840, 620] },
];
const minis = ["claude-code-3", "claude-code", "gemini", "nano-banana", "tier-list", "kortex-cerveau"];

// Forme d'onde fixe : même dessin à chaque rendu, creux au silence.
const barres = (debut: number, nb: number, force: number) => {
  let d = "";
  for (let i = 0; i < nb; i++) {
    const v = Math.abs(Math.sin((i + debut) * 1.7) * Math.sin((i + debut) * 0.37 + 1)) * 0.75 + 0.25;
    const h = Math.max(2, Math.round(v * force));
    d += `M${i * 6 + 3} ${45 - h}V${45 + h}`;
  }
  return d;
};
const Onde = ({ debut, nb, force, classe }: { debut: number; nb: number; force: number; classe?: string }) =>
  <svg className={classe} width={nb * 6} height="90" viewBox={`0 0 ${nb * 6} 90`}><path d={barres(debut, nb, force)} stroke="#a8a2f1" strokeWidth="4" strokeLinecap="round" /></svg>;

function Film({ joue, coupe, zone }: { joue: boolean; coupe: boolean; zone: boolean }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (coupe && film.current?.readyState) film.current.currentTime = zone ? 7 : 4.7; }, [coupe, zone]);
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (joue) v.play().catch(() => {}); else v.pause();
  }, [joue]);
  return <video ref={film} src="/demo/proof/studio-review.mp4" poster="/demo/proof/studio-cover.webp" preload="none" muted loop playsInline />;
}

export default function SceneEditer() {
  return <SceneCamera titre="Dans le Studio Hybana, un silence de cinq secondes est retiré de la vidéo, une zone de l’image est encadrée avec un commentaire, puis une miniature est choisie."
    monde={[1400, 830]} etapes={etapes} plans={plans} duree={15.5}>
    {(n, joue) => {
      const coupe = n >= 3, mini = n >= 7, ici = coupe ? "00:07" : "00:04";
      return <div className={s.studio}>
        <div className={s.haut}><img src="/logo.png" width="30" height="30" alt="" /><i><Grid2x2 /></i>Présentation Hybana<b>Film complet</b>
          <span /><Bell /><i data-actif={mini} className={s.large}><Images />Miniatures</i><i><Trash2 /></i><i><Download /></i></div>
        <div className={s.lecteur}><Film joue={joue && n < 4} coupe={coupe} zone={n >= 4} />
          <div className={s.zone} data-la={n >= 4 && !mini} />
          <img className={s.couverture} data-la={mini} src={`/demo/proof/covers/${n >= 8 ? "claude-code-3" : "gemini"}.webp`} width="960" height="540" alt="" />
          {!mini && <div className={s.temps}><b><Play /></b>{ici} / <span key={String(coupe)}>{coupe ? "00:16" : "00:21"}</span></div>}</div>
        <div className={s.regle}><span>0:00</span><span>0:05</span><span>0:10</span><span>0:15</span><span>0:20</span></div>
        <div className={s.onde}>
          <Onde debut={0} nb={42} force={38} />
          <div className={s.silence} data-choisi={n >= 1} data-coupe={coupe}><Onde debut={42} nb={37} force={4} /><em>5 s de silence</em></div>
          <div className={s.suite} data-coupe={coupe}><Onde debut={79} nb={78} force={38} /></div>
        </div>
        <div className={s.outils}><b data-appui={n === 2}><Scissors />Découper</b><i><ArrowLeft /></i><span data-la={coupe}>5 secondes retirées</span></div>
        <div className={s.panneau}>{mini ? <><h4>Miniatures</h4><div className={s.minis}>
            {minis.map((m, i) => <img key={m} data-choisie={n >= 8 ? i === 0 : i === 2} src={`/demo/proof/covers/${m}.webp`} width="170" height="96" alt="" />)}</div></>
          : <><h4>Commentaires</h4><div className={s.bouton}><Mic />Parler en continu</div>
            <div className={s.a}>À {ici}<span data-actif={n >= 4}>Encadrer une zone</span></div>
            <div className={s.champ}>{n >= 5 ? <span className={s.frappe}>Agrandis ce titre.</span> : "Ton retour sur ce passage…"}</div>
            <div className={s.ajouter} data-appui={n === 6}>Ajouter le commentaire</div>
            <div className={s.note} data-la={n >= 6}><small>00:07 · Zone encadrée</small>Agrandis ce titre.</div></>}</div>
        <Souris x={n < 1 ? 330 : n < 3 ? 86 : n < 4 ? 72 : n < 5 ? 466 : n < 6 ? 1260 : n < 7 ? 1210 : 1080} y={n < 1 ? 700 : n < 3 ? 768 : n < 4 ? 252 : n < 5 ? 422 : n < 6 ? 392 : n < 7 ? 30 : 150}
          clic={n >= 8 ? 4 : n >= 7 ? 3 : n >= 6 ? 2 : n >= 2 ? 1 : 0} />
      </div>;
    }}
  </SceneCamera>;
}
