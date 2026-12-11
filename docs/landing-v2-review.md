# Hybana — créer avec son IA, finaliser et publier

Le positionnement demandé le 10 décembre : « Crée ton contenu avec ton IA et utilise l’outil pour finir l’édition et mettre sur les réseaux ».

La landing, ses métadonnées et son visuel Open Graph suivent ce parcours. Les anciennes promesses de transformation automatique de documents en posts, le scan automatique du profil et les témoignages liés à ce parcours sont retirés de l’accueil. Les quatre scènes illustrent créer, finaliser, publier et suivre. Les chiffres restent explicitement illustratifs.

La VSL de l’ancien produit a été retirée de cet aperçu. Un emplacement attend le nouveau tournage de 60–90 secondes ; il ne faut pas publier cet emplacement comme une vidéo terminée. Lors de son ajout, garder une seule vidéo, sans lecture automatique, avec contrôles natifs et bouton Play blanc simple.

Validation : build Next.js, types et lint réussis. Revue navigateur à 390, 768, 1440 et 1920 pixels ; sélection des scènes et clavier. Les liens de l’aperçu ciblent la préproduction via NEXT_PUBLIC_HYBANA_APP_URL ; leur cible publique par défaut reste app.hybana.com.

Cette branche reste une proposition en brouillon. Aucune publication en production.


## Intégration de la première vidéo montée — 10 décembre
L’aperçu local peut maintenant lire la V1 montée de 64,73 secondes. NEXT_PUBLIC_HYBANA_VSL_URL et NEXT_PUBLIC_HYBANA_VSL_POSTER configurent le MP4 et son affiche (HTTPS ou chemins locaux). Sans vidéo configurée, le bloc d’attente reste affiché. Les fichiers vidéo restent sur le disque des médias, hors du checkout Git. Une seule VSL dans le hero, contrôles natifs, pas de lecture automatique.
Le montage V1 est à relire ; son intégration à l’aperçu ne vaut pas validation éditoriale ni publication en production.

## Vidéo de présentation V2 du 11 décembre

La page d’accueil sert par défaut le montage V5 validé dans Studio, avec une affiche extraite du film. Le MP4 et son affiche sont dans public/videos et portent le préfixe de l’empreinte du master. Les deux variables NEXT_PUBLIC_HYBANA_VSL restent disponibles pour les aperçus.
