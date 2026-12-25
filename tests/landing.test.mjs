// Après npm run build : /landing montre la landing d'origine, boutons vers la liste d'attente, hors de Google.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const base = "http://localhost:3297";
let serveur, landing, accueil;
before(async () => {
  serveur = spawn(process.execPath, [path.join(racine, "node_modules/next/dist/bin/next"), "start", "-p", "3297"], { cwd: racine, stdio: "ignore" });
  for (let i = 0; i < 60 && !landing; i++) {
    try { const r = await fetch(`${base}/landing`); if (r.ok) landing = await r.text(); } catch {}
    if (!landing) await new Promise(r => setTimeout(r, 500));
  }
  if (!landing) throw new Error("serveur injoignable");
  accueil = await (await fetch(`${base}/`)).text();
});
after(() => serveur?.kill());

test("la landing d'origine, sans formulaire", () => {
  assert.match(landing, /oi-hero__actions/);
  assert.match(landing, /Un espace gratuit pour commencer/);
  for (const id of ["du-concret", "comment", "pour-qui", "fonctionnalites", "avis", "faq", "commencer"]) assert.match(landing, new RegExp(`id="${id}"`));
  assert.doesNotMatch(landing, /<form/);
});

test("les quatre boutons mènent à la liste d'attente de l'accueil", () => {
  assert.equal([...landing.matchAll(/<a [^>]*href="\/#liste-attente"/g)].length, 4);
  assert.match(accueil, /id="liste-attente"/);
  const versApp = [...landing.matchAll(/href="(https:\/\/app\.hybana\.com[^"]*)"/g)].map(m => m[1]);
  assert.ok(versApp.length >= 2 && versApp.every(u => u.startsWith("https://app.hybana.com/legal/")));
});

test("hors de Google, l'accueil y reste", async () => {
  assert.match(landing, /<meta name="robots" content="noindex/);
  assert.doesNotMatch(accueil, /noindex/);
  assert.doesNotMatch(await (await fetch(`${base}/sitemap.xml`)).text(), /\/landing/);
  assert.doesNotMatch(await (await fetch(`${base}/robots.txt`)).text(), /\/landing/);
});
