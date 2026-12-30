# Yomi Studio : site vitrine

Site statique construit avec [Astro](https://astro.build). Tout le contenu modifiable est dans `src/contenu/`.

## Avant la mise en ligne

Ouvrez `src/contenu/site.ts` et complétez :

| Champ | Exemple | Si vide |
|---|---|---|
| `whatsapp` **(indispensable)** | `'+224 6XX XX XX XX'` | WhatsApp s'ouvre sans destinataire : **vous ne recevez pas les demandes** |
| `email` | `'contact@votre-domaine.com'` | masqué en ligne |
| `reseaux` | liens complets | masqués en ligne |
| `url` | `'https://www.votre-domaine.com'` | adresse Vercel utilisée si le site y est hébergé |

En local (`npm run dev`), les éléments manquants sont signalés « à compléter ». `npm run build` rappelle aussi ce qui manque.

## Où modifier quoi

| Élément | Fichier |
|---|---|
| WhatsApp, e-mail, réseaux, logo, SEO de l'accueil | `src/contenu/site.ts` |
| Textes de l'accueil, liste des pays | `src/contenu/textes.ts` |
| Divisions (textes, prestations, images, messages WhatsApp, SEO) | `src/contenu/divisions.ts` |
| Services | `src/contenu/services.ts` |
| Offres et leurs messages WhatsApp | `src/contenu/offres.ts` |
| Questions fréquentes | `src/contenu/faq.ts` |
| Vidéos du portfolio | `src/contenu/realisations.ts` |
| Message WhatsApp général | `src/contenu/whatsapp.ts` |
| Couleurs et typographie | `src/styles/tokens.css` |

## Ajouter une vidéo

1. Déposez la vidéo et son image d'aperçu dans `public/videos/` (vertical 9:16 conseillé, MP4 H.264, moins de 8 Mo si possible).
2. Ajoutez une entrée dans la liste `realisations` de `src/contenu/realisations.ts` :

```ts
{
  division: 'immo', // 'immo' | 'fast-food' | 'cosmetic' | 'school'
  titre: 'Présentation d’un appartement',
  video: '/videos/immo-appartement.mp4',
  apercu: '/videos/immo-appartement.jpg',
},
```

La démonstration de cette division disparaît automatiquement. Pour une vidéo YouTube, remplacez `video` par `youtube: 'ID_DE_LA_VIDEO'`.
Pour masquer toutes les démonstrations : `afficherDemonstrations = false`.

## Remplacer le logo

1. Déposez la version claire du logo (lisible sur fond foncé) dans `public/`, par exemple `public/logo.svg`.
2. Dans `src/contenu/site.ts` : `logoClair: '/logo.svg'`.
3. Remplacez aussi `public/favicon.svg`, `public/apple-touch-icon.png` (180 × 180) et `public/partage.jpg` (1200 × 630, image affichée quand le lien est partagé).

## Remplacer les images des divisions

Remplacez les fichiers de `src/assets/divisions/` en gardant les mêmes noms (vertical 9:16, 900 × 1600 ou plus). Les tailles et le format WebP sont générés automatiquement. Pensez à adapter le champ `alt` dans `divisions.ts`.

## Lancer le site en local

Node.js 22.12 ou plus récent est nécessaire.

```powershell
npm install
```
```powershell
npm run dev
```

Le site s'ouvre sur http://localhost:4321. `npm run check` vérifie le code, `npm run build` puis `npm run preview` montrent la version finale.

## Mettre en ligne (Vercel)

1. Complétez `src/contenu/site.ts`.
2. Envoyez le projet sur un dépôt GitHub.
3. Sur vercel.com : « Add New », « Project », choisissez le dépôt, puis « Deploy ». Les réglages sont détectés.
4. Ajoutez votre nom de domaine dans « Settings », « Domains », reportez-le dans `url`, puis renvoyez la modification sur GitHub.
5. Depuis un téléphone, touchez un bouton WhatsApp et vérifiez que la conversation s'ouvre bien avec votre numéro.

Autre hébergeur : `npm run build`, puis publiez le dossier `dist/`. L'hébergeur doit servir `/yomi-immo` à partir de `yomi-immo.html`.
