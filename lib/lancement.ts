// Sortie de Hybana V2 (décision de Ludovic, 13/12/2026) : « laisse la landing classique mais
// ajoute un compte à rebours à vendredi 08:00 (comme ça ils ont la journée pour tester) ».
// Avant l'heure : compte à rebours + liste d'attente, les boutons d'inscription y mènent.
// Après : landing normale, boutons vers l'app. Aucun déploiement à faire à 8 h : la page
// est rendue à chaque requête et compare l'heure du serveur (jamais celle du visiteur).

/** Vendredi 18 décembre 2026, 08:00 heure de Paris (UTC+1 en hiver). */
export const OUVERTURE_ISO = "2026-12-18T08:00:00+01:00";
export const OUVERTURE = Date.parse(OUVERTURE_ISO);

/**
 * Heure du serveur. HYBANA_HORLOGE_TEST (date ISO) la simule pour les tests et les aperçus ;
 * jamais à régler en production.
 */
export function maintenant(): number {
  const simulee = process.env.HYBANA_HORLOGE_TEST;
  if (simulee) {
    const t = Date.parse(simulee);
    if (!Number.isNaN(t)) return t;
  }
  return Date.now();
}

export function avantOuverture(t: number): boolean {
  return t < OUVERTURE;
}

/** Jours, heures, minutes, secondes restants (zéros une fois l'heure passée). */
export function resteAvantOuverture(t: number) {
  let s = Math.max(0, Math.floor((OUVERTURE - t) / 1000));
  const jours = Math.floor(s / 86400); s -= jours * 86400;
  const heures = Math.floor(s / 3600); s -= heures * 3600;
  const minutes = Math.floor(s / 60);
  return { jours, heures, minutes, secondes: s - minutes * 60 };
}
