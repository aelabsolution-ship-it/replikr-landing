// Test des deux états de la landing autour de l'ouverture (vendredi 18/12/2026, 8 h, Paris).
// Lancer après `npm run build` : `npm run test:lancement` (Node 22.18+ ou 24, qui lisent le TypeScript).
// Démarre deux serveurs locaux avec une heure simulée (HYBANA_HORLOGE_TEST) et vérifie la page.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { OUVERTURE, avantOuverture, resteAvantOuverture } from "../lib/lancement.ts";

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const serveurs = [];
after(() => serveurs.forEach(s => s.kill()));

async function demarrer(heure, port) {
  const next = path.join(racine, "node_modules", "next", "dist", "bin", "next");
  const s = spawn(process.execPath, [next, "start", "-p", String(port)], {
    cwd: racine, env: { ...process.env, HYBANA_HORLOGE_TEST: heure }, stdio: "ignore",
  });
  serveurs.push(s);
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(`http://localhost:${port}/`); if (r.ok) return r.text(); } catch {}
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error(`serveur ${port} injoignable`);
}

test("l'heure d'ouverture est vendredi 18/12/2026 à 8 h, heure de Paris", () => {
  assert.equal(new Date(OUVERTURE).toISOString(), "2026-12-18T07:00:00.000Z");
  assert.equal(avantOuverture(Date.parse("2026-12-18T07:59:59+01:00")), true);
  assert.equal(avantOuverture(Date.parse("2026-12-18T08:00:00+01:00")), false);
  assert.deepEqual(resteAvantOuverture(Date.parse("2026-12-17T06:58:30+01:00")), { jours: 1, heures: 1, minutes: 1, secondes: 30 });
  assert.deepEqual(resteAvantOuverture(OUVERTURE + 5000), { jours: 0, heures: 0, minutes: 0, secondes: 0 });
});

test("avant 8 h : compte à rebours, liste d'attente, boutons vers la liste", async () => {
  const html = await demarrer("2026-12-18T07:59:00+01:00", 3291);
  assert.match(html, /data-lancement="attente"/);
  assert.match(html, /id="liste-attente"/);
  assert.match(html, /data-la="m">01</);
  assert.match(html, /href="#liste-attente" class="btn btn--primary btn--sm nav__cta"/);
  assert.match(html, /href="#liste-attente" class="mega-cta"/);
  assert.doesNotMatch(html, /oi-hero__actions/);
  assert.doesNotMatch(html, /nav__login/, "pas de « Se connecter » avant l'heure");
  const versApp = [...html.matchAll(/href="(https:\/\/app\.hybana\.com[^"]*)"/g)].map(m => m[1]);
  assert.deepEqual(versApp.filter(u => !u.startsWith("https://app.hybana.com/legal/")), [], "seuls les liens légaux mènent à l'app");
  assert.ok(versApp.length >= 2, "liens légaux présents");
});

test("à partir de 8 h : landing normale, boutons vers l'app", async () => {
  const html = await demarrer("2026-12-18T08:00:00+01:00", 3292);
  assert.match(html, /data-lancement="ouvert"/);
  assert.doesNotMatch(html, /liste-attente/);
  assert.match(html, /<a href="https:\/\/app\.hybana\.com" class="btn btn--primary btn--sm nav__cta">Commencer gratuitement/);
  assert.match(html, /class="oi-hero__actions"><a href="https:\/\/app\.hybana\.com"/);
  assert.match(html, /href="https:\/\/app\.hybana\.com" class="mega-cta"/);
  assert.match(html, /<a href="https:\/\/app\.hybana\.com" class="nav__login">Se connecter<\/a>/);
});
