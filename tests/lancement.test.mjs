// Après npm run build, vérifier la page avant et après l’ancienne échéance.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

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

for (const [i, heure] of ["2026-12-18T07:59:00+01:00", "2026-12-18T08:00:00+01:00", "2030-01-01T10:00:00Z"].entries()) {
  test(`Liste d’attente sans date, même à ${heure}`, async () => {
    const html = await demarrer(heure, 3291 + i);
    assert.doesNotMatch(html, /data-ouverture|role="timer"|18 décembre|vendredi à 8 h|la-compteur|data-serveur/);
    assert.match(html, /action="\/api\/liste-attente" method="post"/);
    assert.match(html, /On te préviendra dès l’ouverture/);
    assert.match(html, /data-lancement="attente"/);
    assert.match(html, /id="liste-attente"/);
    assert.match(html, /href="#liste-attente" class="btn btn--primary btn--sm nav__cta"/);
    assert.match(html, /href="#liste-attente" class="mega-cta"/);
    assert.doesNotMatch(html, /oi-hero__actions/);
    assert.doesNotMatch(html, /nav__login/, "pas de « Se connecter » en attente");
    const versApp = [...html.matchAll(/href="(https:\/\/app\.hybana\.com[^"]*)"/g)].map(m => m[1]);
    assert.deepEqual(versApp.filter(u => !u.startsWith("https://app.hybana.com/legal/")), [], "seuls les liens légaux mènent à l'app");
    assert.ok(versApp.length >= 2, "liens légaux présents");
  });
}
