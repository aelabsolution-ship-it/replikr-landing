"use client";

import { ArrowUp, BarChart3, Clapperboard, FileImage, Handshake, LayoutDashboard, Library, NotebookPen, X } from "lucide-react";
import SceneCamera, { Reseau, Souris, type Plan } from "./SceneCamera";
import s from "./scenes.module.css";

const DEMANDE = "Reprends le ton de mon dernier post. Explique les cinq nouveautés de Nano Banana 3 et joins mon infographie.";
const etapes = [0.5, 2.6, 3.5, 4.5, 6.1, 7.3, 8.1];
const IA: Plan["pc"] = [0, 20, 600, 640];
const plans: Plan[] = [
  { t: 0, pc: [-130, 20, 860, 590], tel: IA },
  { t: 4.4, duree: 1.5, pc: [900, 20, 800, 550], tel: [1262, 60, 400, 480] },
  { t: 7.9, duree: 1.2, pc: [870, 70, 780, 536], tel: [1000, 62, 520, 624] },
];
const menu = [[LayoutDashboard, "Tableau de bord"], [Clapperboard, "Studio"], [NotebookPen, "Carnet de tournage"], [Library, "Ressources"], [BarChart3, "Données"], [Handshake, "Sponsors"]] as const;
const prevus: Record<number, string> = { 2: "9 h", 4: "18 h", 9: "9 h", 15: "12 h" };

export default function SceneCreer() {
  return <SceneCamera titre="Dans ton IA, tu demandes un post. Le brouillon arrive dans la file À valider du tableau de bord Hybana, avec son visuel et sa note, puis s’ouvre pour la relecture."
    monde={[1700, 700]} etapes={etapes} plans={plans} duree={12}>
    {(n) => <>
      <div className={s.ia}>
        <div className={s.iaBarre}><img src="/demo/proof/claude.svg" width="26" height="26" alt="" />Claude</div>
        <div className={s.bulle} data-la={n >= 1}><span className={s.jointe}><FileImage />Nano Banana 3.png</span>{DEMANDE}</div>
        <div className={s.reponse} data-la={n >= 2}><img src="/demo/proof/claude.svg" width="24" height="24" alt="" /><span>C’est prêt. Je dépose le brouillon dans Hybana.</span></div>
        <div className={s.creux} data-la={n >= 3} />
        <div className={s.iaSaisie}>Répondre…<b><ArrowUp /></b></div>
      </div>

      <div className={s.app}>
        <div className={s.menu}><div className={s.marque}><img src="/logo.png" width="26" height="26" alt="" />HYBANA</div>
          {menu.map(([Icone, nom], i) => <span key={nom} data-actif={i === 0}><Icone />{nom}</span>)}</div>
        <div className={s.mois}><h4>Janvier 2027</h4><div className={s.grille}>
          {Array.from({ length: 20 }, (_, i) => <span key={i}><b>{i + 4 + 2 * Math.floor(i / 5)}</b>{prevus[i] && <i><Reseau nom={i % 4 ? "linkedin" : "instagram"} taille={15} />{prevus[i]}</i>}</span>)}</div></div>
        <div className={s.file}><h4>À valider <em key={n >= 5 ? "3" : "2"}>{n >= 5 ? 3 : 2}</em></h4>
          <div className={s.lignes} data-place={n >= 4}>
            <div className={s.ligne}><Reseau nom="instagram" />Mon IA sans Wi-Fi<strong>8/10</strong></div>
            <div className={s.ligne}><Reseau nom="facebook" />Mes 3 réglages Claude<strong>9/10</strong></div>
          </div></div>
        <div className={s.voile} data-la={n >= 7} />
        <div className={s.fiche} data-la={n >= 7}>
          <h4>À valider<X /></h4>
          <div className={s.apercu}><div><small><Reseau nom="linkedin" taille={20} />LinkedIn</small>
            <b>Nano Banana 3 : ce qui change.</b><p>Tu modifies un seul objet. Le reste de l’image ne bouge plus.</p><p>Les cinq nouveautés sont dans l’infographie.</p></div>
            <img src="/demo/proof/nano-banana-3.webp" width="800" height="1000" alt="" loading="lazy" /></div>
          <div className={s.actions}><b>Programmer demain à 9 h</b><span>Retoucher</span></div>
        </div>
      </div>

      {/* Le même objet du début à la fin : il quitte la conversation et prend sa place dans la file. */}
      <div className={s.brouillon} data-la={n >= 3} data-range={n >= 4} data-cache={n >= 7}>
        <Reseau nom="linkedin" />Nano Banana 3 : ce qui…<strong data-la={n >= 5}>9/10</strong>
      </div>
      <Souris x={n >= 6 ? 1500 : 1600} y={n >= 6 ? 132 : 470} clic={n >= 7 ? 1 : 0} cache={n < 5 || n >= 7} />
    </>}
  </SceneCamera>;
}
