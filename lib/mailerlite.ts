// Inscrits de la liste d'attente -> groupe MailerLite « Hybana liste d'attente » (compte
// MailerLite d'Aelab, MAILERLITE_API_KEY sur Railway). Le Sheet reste la source de vérité :
// sans clé, ou si MailerLite est en panne, l'inscription passe quand même.
const API = "https://connect.mailerlite.com/api";
const ids = new Map<string, string>();

type Transport = typeof fetch;

export async function ajouterAuGroupe(email: string, groupe: string,
  cle = process.env.MAILERLITE_API_KEY || "", transport: Transport = fetch): Promise<boolean> {
  if (!cle) return false;
  const api = async (chemin: string, corps?: unknown) => {
    const r = await transport(API + chemin, {
      method: corps ? "POST" : "GET",
      headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json", Accept: "application/json" },
      body: corps ? JSON.stringify(corps) : undefined,
      signal: AbortSignal.timeout(8000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`MailerLite ${r.status}${j?.message ? ` : ${j.message}` : ""}`);
    return j;
  };
  let id = ids.get(groupe);
  if (!id) {
    const liste = await api(`/groups?limit=100&filter[name]=${encodeURIComponent(groupe)}`);
    const trouve = (liste.data || []).find((g: { id: string; name: string }) => g.name === groupe);
    id = String(trouve ? trouve.id : (await api("/groups", { name: groupe })).data.id);
    ids.set(groupe, id);
  }
  // Sans status : un abonné existant garde le sien (un désinscrit n'est jamais réabonné).
  await api("/subscribers", { email, groups: [id] });
  return true;
}

export function _oublierGroupes() { ids.clear(); }
