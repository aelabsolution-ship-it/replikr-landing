"use client";

import { useState } from "react";

const offers = [
  { id:"gratuit", title: "Gratuit", annual: 0, month: 0, lines: ["1 page de capture active", "100 contacts par mois et export CSV", "Connexion à ton IA et carnet d’idées", "Studio local Windows en accès pilote"] },
  { id:"starter", title: "Starter", annual: 144, month: 15, lines: ["1 réseau connecté", "3 ressources actives", "Programmation et pages sans signature Hybana"] },
  { id:"complet", title: "Complet", annual: 348, month: 36, lines: ["3 réseaux connectés", "10 ressources actives", "Statistiques par réseau"] },
  { id:"createur", title: "Créateur", annual: 708, month: 74, lines: ["Tous les réseaux pris en charge", "50 ressources actives", "Statistiques par réseau"] },
];

export default function LandingOffers({appUrl}: {appUrl: string}) {
  const [annual, setAnnual] = useState(true);
  return <section id="tarifs" className="hb-offers">
    <div className="oi-wide"><div className="hb-offers-head"><h2>Tarifs</h2>
      <div role="group" aria-label="Période de facturation" className="hb-offers-switch">
        <button type="button" aria-pressed={annual} onClick={()=>setAnnual(true)}>Annuel</button>
        <button type="button" aria-pressed={!annual} onClick={()=>setAnnual(false)}>Mensuel</button>
      </div></div>
      <div className="hb-offers-grid">{offers.map(offer=><article key={offer.title}>
        <h3>{offer.title}</h3>
        <p className="hb-offers-price"><strong>{annual ? offer.annual/12 : offer.month} €</strong>{offer.month>0 && " HT / mois"}</p>
        <p className="hb-offers-period">{!offer.month ? "Sans carte, sans limite de durée" : annual ? offer.annual+" € HT facturés par an" : "Facturation mensuelle"}</p>
        <ul>{offer.lines.map(line=><li key={line}>{line}</li>)}</ul>
        <a href={offer.month ? appUrl+"/billing?offre="+offer.id+"&periode="+(annual?"an":"mois") : appUrl}>{offer.month?"Choisir "+offer.title:"Commencer gratuitement"}</a>
      </article>)}</div>
    </div></section>;
}

