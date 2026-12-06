// Script de démarrage de /test, exécuté avant le premier affichage (voir TestMotion.tsx).
export const BOOT = `(function(){var d=document.documentElement;d.classList.add("v2-page");
if(!window.matchMedia||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.classList.add("v2-motion");
setTimeout(function(){if(!window.__v2motion)d.classList.remove("v2-motion")},4000);})();`;
