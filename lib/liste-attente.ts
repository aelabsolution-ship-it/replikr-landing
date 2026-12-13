// Inscrits de la liste d'attente : jamais stockés par Hybana (décision du 24/10).
//   NEXT_PUBLIC_MAILERLITE_FORM_ACTION = URL « action » d'un formulaire intégré MailerLite
//   (https://assets.mailerlite.com/jsonp/<compte>/forms/<formulaire>/subscribe).
//   Sans elle, le formulaire ouvre un e-mail prérempli vers l'adresse de contact du site.
import { OUVERTURE, resteAvantOuverture } from "./lancement";

export const mailerliteAction = (() => {
  const url = process.env.NEXT_PUBLIC_MAILERLITE_FORM_ACTION || "";
  return /^https:\/\/assets\.mailerlite\.com\/jsonp\/\d+\/forms\/\d+\/subscribe$/.test(url) ? url : "";
})();

export const contactListeAttente = "ludovic.nedelec@aelabsolution.com";

const deux = (n: number) => String(n).padStart(2, "0");

/**
 * Bloc HTML (rendu serveur) : compte à rebours + formulaire. Fonctionne sans JavaScript ;
 * components/AttenteLancement.tsx fait tourner le compteur et envoie le formulaire.
 * Toutes les valeurs insérées sont des constantes ou des nombres.
 */
export function blocListeAttente(t: number): string {
  const r = resteAvantOuverture(t);
  const action = mailerliteAction
    ? `action="${mailerliteAction}" method="post"`
    : `action="mailto:${contactListeAttente}?subject=Liste%20d%27attente%20Hybana" method="post" enctype="text/plain"`;
  const unite = (cle: string, valeur: string, nom: string) =>
    `<span class="la-unite"><b data-la="${cle}">${valeur}</b><small>${nom}</small></span>`;
  return `<div class="la-bloc" id="liste-attente" data-ouverture="${OUVERTURE}" data-serveur="${t}">`
    + `<p class="la-titre">Ouverture vendredi 18 décembre à 8 h</p>`
    + `<div class="la-compteur" role="timer" aria-label="Temps restant avant l’ouverture">`
    + unite("j", String(r.jours), "jours") + unite("h", deux(r.heures), "heures")
    + unite("m", deux(r.minutes), "min") + unite("s", deux(r.secondes), "s")
    + `</div>`
    + `<form class="la-form" ${action}>`
    + `<label for="la-email" class="la-sr">Ton adresse e-mail</label>`
    + `<input id="la-email" name="fields[email]" type="email" required autocomplete="email" placeholder="Ton adresse e-mail">`
    + `<button type="submit">Me prévenir</button></form>`
    + `<p class="la-merci" role="status" hidden>C’est noté. Rendez-vous vendredi à 8 h.</p>`
    + `<p class="la-erreur" role="alert" hidden>L’inscription n’est pas passée. Réessaie dans un instant.</p>`
    + `<p class="la-note">Gratuit au départ. On t’écrit à l’ouverture, désinscription en un clic. <a href="https://app.hybana.com/legal/confidentialite">Confidentialité</a></p>`
    + `</div>`;
}
