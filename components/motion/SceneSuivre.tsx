"use client";

import { Check, ChevronDown, ChevronRight } from "lucide-react";
import SceneCamera, { Reseau, Souris, type Plan } from "./SceneCamera";
import s from "./scenes.module.css";

const nombre = (n: number) => n.toLocaleString("fr-FR");
const posts = [
  { titre: "Le chat a disparu", mini: "cowork-chat", net: "instagram", vues: 41200, clics: 96, contacts: 9 },
  { titre: "Le classement des IA", mini: "tier-list", net: "facebook", vues: 18400, clics: 118, contacts: 21 },
  { titre: "Nano Banana 3", mini: "nano-banana", net: "linkedin", vues: 6300, clics: 212, contacts: 64 },
] as const;
const PAR_CONTACTS = [2, 1, 0]; // rang de chaque post avec le tri « Les plus rentables » de l'app
const contacts = [["Léa", "10 h 12"], ["Sam", "10 h 40"], ["Alix", "11 h 05"], ["Noé", "11 h 31"]];
const etapes = [0.4, 2.3, 3.1, 3.9, 6.2, 7.6, 8.2];
const TABLE: Plan["pc"] = [0, 0, 760, 560];
const plans: Plan[] = [
  { t: 0, pc: TABLE, tel: [8, 4, 524, 580] },
  { t: 5.9, duree: 1.2, pc: [-20, 190, 740, 509], tel: [8, 160, 524, 500] },
  { t: 7.5, duree: 1.3, pc: [400, -10, 840, 577], tel: [748, 0, 480, 560] },
];

export default function SceneSuivre() {
  return <SceneCamera titre="Exemple. Avec le tri Les plus vus, le post Nano Banana 3 arrive dernier. Avec Les plus rentables, il passe premier : 6 300 vues, 212 clics et 64 contacts, dont la liste s’affiche."
    monde={[1240, 700]} etapes={etapes} plans={plans} duree={12.5}>
    {(n) => {
      const trie = n >= 4;
      return <>
        <div className={s.donnees}>
          <div className={s.onglets}><h4>Données</h4><span className={s.clics}>Vue d’ensemble</span><span data-actif="true">Posts</span><span>Contacts</span></div>
          <div className={s.tri}><span>Tous tes posts</span><b data-ouvert={n === 3}>{trie ? "Les plus rentables" : "Les plus vus"}<ChevronDown /></b>
            <div className={s.choix} data-la={n === 3}><span data-actif="true">Les plus rentables</span><span>Les plus vus</span><span>Les plus récents</span></div></div>
          <div className={s.entetes}><span>Post</span><span data-actif={!trie}>Vues</span><span className={s.clics}>Clics</span><span data-actif={trie}>Contacts</span></div>
          <div className={s.table}>{posts.map((p, i) => {
            const rang = trie ? PAR_CONTACTS[i] : i;
            const part = trie ? p.contacts / 64 : p.vues / 41200;
            return <div key={p.titre} className={s.rang} data-premier={rang === 0} data-suivi={n >= 5 && rang === 0} data-retrait={n >= 5 && rang > 0} style={{ transform: `translateY(${rang * 104 + (n >= 5 && rang === 2 ? 14 : 0)}px)`, transitionDelay: `${rang * 60}ms`, zIndex: 3 - rang }}>
              <i style={{ transform: `scaleX(${n >= 1 ? part : 0})` }} />
              <img src={`/demo/proof/covers/${p.mini}.webp`} width="92" height="52" alt="" loading="lazy" />
              <span>{p.titre}<small><Reseau nom={p.net} taille={17} />{p.net === "linkedin" ? "LinkedIn" : p.net === "instagram" ? "Instagram" : "Facebook"}</small></span>
              <b data-actif={!trie}>{nombre(p.vues)}</b><b className={s.clics}>{p.clics}</b><b data-actif={trie}>{p.contacts}</b>
            </div>;
          })}</div>
          <div className={s.chemin} data-la={n >= 5}>{["Post", "Clic", "Contact"].map((nom, i) => <span key={nom} style={{ transitionDelay: `${i * 260}ms` }}>{i > 0 && <ChevronRight />}<em><small>{nom}</small>{["6 300 vues", "212", "64"][i]}</em></span>)}</div>
          <div className={s.exemple}>Données illustratives</div>
        </div>
        <div className={s.contacts} data-la={n >= 6}><h4>Contacts <em>64</em></h4><small>Page « Guide Nano Banana 3 »</small>
          {contacts.map(([nom, heure], i) => <div key={nom} data-la={n >= 7} style={{ transitionDelay: `${i * 130}ms` }}>
            <b>{nom[0]}</b><span>{nom}<small>{nom.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "")}@example.org</small></span><em><Reseau nom="linkedin" taille={18} />{heure}</em><Check /></div>)}
        </div>
        <Souris x={n < 2 ? 560 : 640} y={n < 2 ? 520 : n < 3 ? 104 : 160} clic={n >= 4 ? 2 : n >= 3 ? 1 : 0} cache={n >= 5} />
      </>;
    }}
  </SceneCamera>;
}
