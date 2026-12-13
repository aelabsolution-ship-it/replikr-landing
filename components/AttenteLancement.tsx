"use client";

import { useEffect } from "react";

/**
 * Anime le bloc #liste-attente rendu par le serveur.
 * Le compteur part de l'heure du SERVEUR (data-serveur) : une horloge fausse chez le
 * visiteur ne change rien. À zéro, la page se recharge et le serveur sert la landing normale.
 */
export default function AttenteLancement() {
  useEffect(() => {
    const bloc = document.getElementById("liste-attente");
    if (!bloc) return;
    const ouverture = Number(bloc.dataset.ouverture);
    const ecart = Number(bloc.dataset.serveur) - Date.now();
    const champs = Object.fromEntries(["j", "h", "m", "s"].map(k => [k, bloc.querySelector<HTMLElement>(`[data-la="${k}"]`)]));
    const deux = (n: number) => String(n).padStart(2, "0");
    let recharge = false;
    const tic = () => {
      const reste = Math.max(0, Math.floor((ouverture - (Date.now() + ecart)) / 1000));
      if (reste === 0 && !recharge) { recharge = true; window.setTimeout(() => window.location.reload(), 1500); }
      const j = Math.floor(reste / 86400), h = Math.floor(reste % 86400 / 3600), m = Math.floor(reste % 3600 / 60), s = reste % 60;
      if (champs.j) champs.j.textContent = String(j);
      if (champs.h) champs.h.textContent = deux(h);
      if (champs.m) champs.m.textContent = deux(m);
      if (champs.s) champs.s.textContent = deux(s);
    };
    tic();
    const minuterie = window.setInterval(tic, 1000);

    const form = bloc.querySelector<HTMLFormElement>("form");
    const merci = bloc.querySelector<HTMLElement>(".la-merci");
    const erreur = bloc.querySelector<HTMLElement>(".la-erreur");
    const envoyer = async (event: SubmitEvent) => {
      if (!form) return;
      const email = String(new FormData(form).get("fields[email]") || "").trim();
      if (!email) return;
      const action = form.getAttribute("action") || "";
      event.preventDefault();
      if (action.startsWith("mailto:")) {
        // Pas encore de formulaire MailerLite : e-mail prérempli, rien n'est stocké ici.
        const corps = encodeURIComponent(`Préviens-moi à l'ouverture de Hybana : ${email}`);
        window.location.href = `${action}&body=${corps}`;
      } else {
        const bouton = form.querySelector("button");
        if (bouton) bouton.disabled = true;
        try {
          const donnees = new FormData();
          donnees.append("fields[email]", email);
          donnees.append("ml-submit", "1");
          donnees.append("anticsrf", "true");
          await fetch(action, { method: "POST", body: donnees, mode: "no-cors" });
        } catch {
          if (erreur) erreur.hidden = false;
          if (bouton) bouton.disabled = false;
          return;
        }
      }
      form.hidden = true;
      if (erreur) erreur.hidden = true;
      if (merci) merci.hidden = false;
    };
    form?.addEventListener("submit", envoyer);
    return () => { window.clearInterval(minuterie); form?.removeEventListener("submit", envoyer); };
  }, []);
  return null;
}
