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
    const montrer = (ok: boolean, message?: string) => {
      if (ok) { if (form) form.hidden = true; if (merci) merci.hidden = false; if (erreur) erreur.hidden = true; }
      else if (erreur) { if (message) erreur.textContent = message; erreur.hidden = false; }
    };
    // Retour d'un envoi sans JavaScript (/api/liste-attente redirige avec ?inscrit=1 ou 0).
    const retour = new URLSearchParams(window.location.search).get("inscrit");
    if (retour) montrer(retour === "1");

    const envoyer = async (event: SubmitEvent) => {
      if (!form) return;
      event.preventDefault();
      const donnees = new FormData(form);
      const email = String(donnees.get("email") || "").trim();
      if (!email) return;
      const bouton = form.querySelector("button");
      if (bouton) bouton.disabled = true;
      if (erreur) erreur.hidden = true;
      try {
        const r = await fetch("/api/liste-attente", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, page: window.location.href, website: String(donnees.get("website") || "") }),
        });
        const corps = await r.json().catch(() => null);
        if (r.ok && corps?.ok) montrer(true);
        else montrer(false, corps?.error);
      } catch {
        montrer(false);
      }
      if (bouton) bouton.disabled = false;
    };
    form?.addEventListener("submit", envoyer);
    return () => { window.clearInterval(minuterie); form?.removeEventListener("submit", envoyer); };
  }, []);
  return null;
}
