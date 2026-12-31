# Yomi Studio : reprise du travail

Site vitrine commercial en français (Astro, statique). Le mode d'emploi est dans `README.md`.

- En ligne : https://yomi-studio.vercel.app (la seule adresse publique ; les adresses « team-nanga » demandent une connexion Vercel)
- Dépôt **public** : https://github.com/nangaalexiscamara4pixel/Yomi-Studio, branche `main`. Chaque push met le site en ligne.
- Projet Vercel : `yomi-studio`.

## Règles du cahier des charges

- Ne jamais inventer de clients, témoignages, chiffres, prix, garanties ou coordonnées.
- Pas de promesse médicale ni de résultat garanti pour les cosmétiques.
- Une démonstration est toujours étiquetée comme telle.
- Priorité au mobile. WhatsApp est le canal de conversion principal.
- Prix donnés par le client (dans `src/contenu/offres.ts`, repris dans `faq.ts`) : 250 000 GNF et 500 000 GNF. La période (semaine ou mois) reste à confirmer.
- Noms choisis par le client : « Yomi Cosmetique » et « Yomi Skool » (les identifiants internes restent `cosmetic` et `school`). Le nom d'une division tient toujours sur une ligne.
- Tout le contenu reste dans `src/contenu/`, les couleurs dans `src/styles/tokens.css`.

## Direction artistique

Un plateau de studio : quatre fonds papier colorés, un par division, suspendus à un rail dans la première section. Fond « encre » (lie-de-vin), accent « feu » (orange), police Mona Sans large pour les titres.

## État au 31 décembre 2026

Fait : toutes les sections, les quatre pages de division, le formulaire vers WhatsApp, le numéro WhatsApp, et les vidéos réelles avec personnage de Yomi Cosmetique (4), Yomi Fast Food (3) et Yomi Skool (3, nombre choisi par le client).

Reste à faire :

1. Vidéos de Yomi Immo (aucune fournie pour l'instant ; son personnage est déjà en place).
2. Liens Facebook, Instagram et TikTok dans `src/contenu/site.ts`. Les deux numéros, l'e-mail, LinkedIn et le portfolio sont en place.
3. Logo et couleurs définitifs.
4. Test sur un vrai téléphone, dont l'envoi d'un message WhatsApp.

## Ajouter une division réelle (méthode suivie pour Cosmetique)

- Vidéos : convertir en 720 × 1280, H.264, environ 1 Mbit/s, son AAC 96 kbit/s, « faststart ». Ranger la vidéo et un aperçu WebP dans `public/videos/`, puis ajouter les entrées dans `src/contenu/realisations.ts`. Ne jamais modifier les originaux.
- Personnage : détourer le fond vert, enregistrer en WebP transparent dans `src/assets/divisions/`, puis remplir le champ `personnage` de la division dans `src/contenu/divisions.ts`.
- Vérifier la lecture de chaque vidéo en format mobile et ordinateur, puis de nouveau en ligne après le push.

## Précautions

- Git : l'adresse d'auteur est l'adresse anonyme GitHub, réglée dans ce dépôt. Ne pas mettre l'e-mail personnel dans les commits (le client a accepté de l'afficher sur le site).
- Vérifier l'espace disque avant de convertir des vidéos : le disque C: a été saturé pendant le projet.
- `python` ne répond pas dans Git Bash sur cet ordinateur : utiliser Node.
- `npm run dev` signale les informations manquantes ; `npm run check` doit rester à 0 erreur.
