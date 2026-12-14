// Liste d'attente de la sortie V2 : chaque adresse part dans le Google Sheet des leads
// d'Aelab (même Apps Script que aelabsolution.com), onglet « Hybana liste d'attente »,
// puis dans le groupe MailerLite du même nom (lib/mailerlite.ts).
// Hybana ne garde rien. LEAD_WEBHOOK_URL = URL /exec de l'Apps Script (variable Railway).
import { NextResponse } from "next/server";
import { ajouterAuGroupe } from "@/lib/mailerlite";

export const dynamic = "force-dynamic";

const ONGLET = "Hybana liste d'attente";
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[a-z]{2,24}$/i;
const derniers = new Map<string, number[]>();

function tropDeDemandes(ip: string) {
  const maintenant = Date.now();
  const liste = (derniers.get(ip) || []).filter(t => maintenant - t < 60_000);
  liste.push(maintenant);
  derniers.set(ip, liste);
  if (derniers.size > 5000) derniers.clear();
  return liste.length > 5;
}

export async function POST(request: Request) {
  const formulaire = !(request.headers.get("content-type") || "").includes("application/json");
  let email = "", page = "", piege = "";
  try {
    if (formulaire) {
      const donnees = await request.formData();
      email = String(donnees.get("email") || "");
      piege = String(donnees.get("website") || "");
      page = request.headers.get("referer") || "";
    } else {
      const corps = await request.json();
      email = String(corps?.email || "");
      page = String(corps?.page || "");
      piege = String(corps?.website || "");
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Requête illisible." }, { status: 400 });
  }
  email = email.trim().toLowerCase();
  page = page.slice(0, 300);
  // Sans JavaScript, le formulaire revient sur la page avec un message.
  const reponse = (ok: boolean, statut = 200, error?: string) => formulaire
    ? NextResponse.redirect(new URL(ok ? "/?inscrit=1#liste-attente" : "/?inscrit=0#liste-attente", request.url), 303)
    : NextResponse.json(ok ? { ok: true } : { ok: false, error }, { status: statut });

  if (piege) return reponse(true);
  if (!EMAIL.test(email)) return reponse(false, 400, "Adresse e-mail invalide.");
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "inconnue";
  if (tropDeDemandes(ip)) return reponse(false, 429, "Trop de demandes. Réessaie dans une minute.");

  const webhook = process.env.LEAD_WEBHOOK_URL || "";
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(webhook)) {
    console.error("[liste-attente] LEAD_WEBHOOK_URL absente ou invalide : adresse non enregistrée");
    return reponse(false, 503, "L’inscription est momentanément indisponible. Réessaie plus tard.");
  }
  try {
    const r = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tab: ONGLET, email, prenom: "",
        magnet: "hybana-liste-attente", magnetTitle: "Liste d'attente Hybana",
        source: page, ts: new Date().toISOString(),
      }),
    });
    const retour = await r.json().catch(() => null);
    if (!r.ok || !retour?.ok) throw new Error(`réponse ${r.status}`);
  } catch (err) {
    console.error("[liste-attente] envoi au Sheet impossible :", (err as Error).message);
    return reponse(false, 502, "L’inscription n’est pas passée. Réessaie dans un instant.");
  }
  // L'adresse est déjà dans le Sheet : un échec MailerLite ne bloque pas l'inscription.
  await ajouterAuGroupe(email, ONGLET)
    .catch(err => console.error("[liste-attente] MailerLite :", (err as Error).message));
  return reponse(true);
}
