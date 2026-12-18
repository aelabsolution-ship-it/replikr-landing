"use client";

import { useEffect } from "react";

export default function AttenteLancement() {
  useEffect(() => {
    const bloc = document.getElementById("liste-attente");
    if (!bloc) return;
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
    return () => { form?.removeEventListener("submit", envoyer); };
  }, []);
  return null;
}
