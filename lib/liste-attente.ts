// Inscrits de la liste d'attente : envoyés par app/api/liste-attente au Google Sheet des
// leads d'Aelab (onglet « Hybana liste d'attente »). Hybana ne stocke rien.
export function blocListeAttente(): string {
  return `<div class="la-bloc" id="liste-attente">`
    + `<p class="la-titre">Rejoins la liste d’attente</p>`
    + `<form class="la-form" action="/api/liste-attente" method="post">`
    + `<label for="la-email" class="la-sr">Ton adresse e-mail</label>`
    + `<input id="la-email" name="email" type="email" required autocomplete="email" placeholder="Ton adresse e-mail">`
    + `<input class="la-sr" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">`
    + `<button type="submit">Me prévenir</button></form>`
    + `<p class="la-merci" role="status" hidden>C’est noté. On te préviendra dès l’ouverture.</p>`
    + `<p class="la-erreur" role="alert" hidden>L’inscription n’est pas passée. Réessaie dans un instant.</p>`
    + `<p class="la-note">Gratuit au départ. On t’écrit à l’ouverture, désinscription en un clic. <a href="https://app.hybana.com/legal/confidentialite">Confidentialité</a></p>`
    + `</div>`;
}
