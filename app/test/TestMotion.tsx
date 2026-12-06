"use client";

import { useEffect } from "react";

/**
 * Page /test uniquement : apparitions au défilement et maquettes qui « jouent ».
 * Le script de démarrage (boot.ts, rendu en tête de page) pose `v2-motion` sur <html> avant
 * le premier affichage, pour que les états de départ soient en place sans clignotement.
 * Ce composant ajoute ensuite `is-in` quand l'élément arrive à l'écran. Une seule fois.
 * Sans JavaScript, ou avec « réduire les animations », tout est affiché tel quel.
 */
export default function TestMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const w = window as typeof window & { __v2motion?: boolean };
    w.__v2motion = true;
    root.classList.add("v2-page");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cleanups: Array<() => void> = [];

    const showAll = () => document.querySelectorAll<HTMLElement>("[data-v2], [data-v2-stagger], [data-v2-story]")
      .forEach(el => el.classList.add("is-in"));

    if (reduce.matches) {
      root.classList.remove("v2-motion");
      showAll();
    } else {
      root.classList.add("v2-motion");

      // Texte et listes : ce qui entre ensemble à l'écran part en cascade (70 ms d'écart).
      const reveal = new IntersectionObserver(entries => {
        const batch = entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        batch.forEach((el, i) => {
          el.style.setProperty("--d", `${Math.min(i, 5) * 70}ms`);
          el.classList.add("is-in");
          reveal.unobserve(el);
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });

      // Maquettes : elles jouent leur histoire quand on les voit vraiment (40 % à l'écran).
      const story = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          story.unobserve(e.target);
        });
      }, { threshold: .4 });

      document.querySelectorAll<HTMLElement>("[data-v2], [data-v2-stagger]").forEach(el => {
        // Arrivée par une ancre (#faq) : ce qui est déjà au-dessus s'affiche sans jouer.
        if (el.getBoundingClientRect().bottom < 0) el.classList.add("is-in");
        else reveal.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-v2-story]").forEach(el => {
        if (el.getBoundingClientRect().bottom < 0) el.classList.add("is-in");
        else story.observe(el);
      });

      const stop = () => { root.classList.remove("v2-motion"); showAll(); };
      reduce.addEventListener("change", stop);
      cleanups.push(() => { reveal.disconnect(); story.disconnect(); reduce.removeEventListener("change", stop); });
    }

    // Rail des trois étapes : la page d'accueil l'allonge en hauteur (recalcul de mise en
    // page à chaque image). Ici on le remplit par une échelle verticale, au même rythme.
    const rail = document.querySelector<HTMLElement>(".v2-steps .oi-track__rail");
    if (rail) {
      const narrow = window.matchMedia("(max-width: 1000px)");
      let frame = 0;
      const update = () => {
        frame = 0;
        const rect = rail.getBoundingClientRect();
        const height = Math.max(0, Math.min(rect.height, innerHeight * (narrow.matches ? .6 : .34) - rect.top));
        rail.style.setProperty("--v2-fill", rect.height ? (height / rect.height).toFixed(4) : "0");
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      update();
      cleanups.push(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      });
    }

    return () => {
      cleanups.forEach(fn => fn());
      root.classList.remove("v2-page", "v2-motion");
      w.__v2motion = false;
    };
  }, []);
  return null;
}
