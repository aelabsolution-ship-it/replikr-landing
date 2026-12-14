// Groupe MailerLite de la liste d'attente : `node --test tests/mailerlite.test.mjs` (Node 22.18+).
import { test } from "node:test";
import assert from "node:assert/strict";
import { ajouterAuGroupe, _oublierGroupes } from "../lib/mailerlite.ts";

function faux(groupes) {
  const appels = [];
  const t = async (url, o) => {
    appels.push({ url, method: o.method, body: o.body && JSON.parse(o.body) });
    if (url.includes("/groups?")) return { ok: true, json: async () => ({ data: groupes }) };
    if (url.endsWith("/groups")) return { ok: true, json: async () => ({ data: { id: 77 } }) };
    return { ok: true, json: async () => ({ data: {} }) };
  };
  return { t, appels };
}

test("ajoute au groupe existant sans toucher au statut", async () => {
  _oublierGroupes();
  const { t, appels } = faux([{ id: "5", name: "Hybana liste d'attente" }]);
  assert.equal(await ajouterAuGroupe("a@b.fr", "Hybana liste d'attente", "cle", t), true);
  assert.deepEqual(appels.at(-1).body, { email: "a@b.fr", groups: ["5"] });
});

test("crée le groupe une seule fois s'il manque", async () => {
  _oublierGroupes();
  const { t, appels } = faux([]);
  await ajouterAuGroupe("a@b.fr", "G", "cle", t);
  await ajouterAuGroupe("c@d.fr", "G", "cle", t);
  assert.equal(appels.filter(a => a.url.endsWith("/groups")).length, 1);
  assert.deepEqual(appels.filter(a => a.url.endsWith("/subscribers")).map(a => a.body.groups[0]), ["77", "77"]);
});

test("sans clé : rien n'est envoyé", async () => {
  const { t, appels } = faux([]);
  assert.equal(await ajouterAuGroupe("a@b.fr", "G", "", t), false);
  assert.equal(appels.length, 0);
});

test("une erreur MailerLite remonte (la route la journalise sans bloquer)", async () => {
  _oublierGroupes();
  const t = async () => ({ ok: false, status: 401, json: async () => ({ message: "Unauthenticated." }) });
  await assert.rejects(ajouterAuGroupe("a@b.fr", "G", "cle", t), /MailerLite 401/);
});
