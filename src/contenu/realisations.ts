import type { DivisionId } from './divisions';

/**
 * PORTFOLIO — ajouter une vidéo réelle
 * 1. Déposez la vidéo dans /public/videos et une image d'aperçu dans /public/videos
 *    (format vertical 9:16 conseillé, MP4 H.264, idéalement moins de 8 Mo).
 * 2. Ajoutez une ligne dans `realisations` ci-dessous. C'est tout.
 *
 * Vidéo hébergée sur YouTube : utilisez `youtube: 'ID_DE_LA_VIDEO'` à la place de `video`.
 * Dès qu'une division possède au moins une vidéo réelle, son emplacement de
 * démonstration disparaît automatiquement.
 */
export interface Realisation {
  division: DivisionId;
  titre: string;
  /** Ex. '/videos/immo-villa.mp4' */
  video?: string;
  youtube?: string;
  /** Ex. '/videos/immo-villa.jpg' */
  apercu: string;
  /** Une phrase de contexte, facultative. */
  description?: string;
}

export const realisations: Realisation[] = [
  {
    division: 'cosmetic',
    titre: 'La beauté commence avec vous',
    video: '/videos/cosmetic-la-beaute-commence.mp4',
    apercu: '/videos/cosmetic-la-beaute-commence.webp',
    description: 'Présentation de l’univers Yomi Cosmetique',
  },
  {
    division: 'cosmetic',
    titre: 'La beauté au quotidien',
    video: '/videos/cosmetic-beaute-au-quotidien.mp4',
    apercu: '/videos/cosmetic-beaute-au-quotidien.webp',
    description: 'Les produits d’une routine beauté',
  },
  {
    division: 'cosmetic',
    titre: 'Cinq minutes pour moi',
    video: '/videos/cosmetic-cinq-minutes.mp4',
    apercu: '/videos/cosmetic-cinq-minutes.webp',
    description: 'Une pause au milieu des notifications',
  },
  {
    division: 'cosmetic',
    titre: 'Prenez soin de vous',
    video: '/videos/cosmetic-prenez-soin-de-vous.mp4',
    apercu: '/videos/cosmetic-prenez-soin-de-vous.webp',
    description: 'Soins, maquillage et parfum',
  },
  {
    division: 'fast-food',
    titre: 'Envie de bien manger ?',
    video: '/videos/fast-food-envie-de-bien-manger.mp4',
    apercu: '/videos/fast-food-envie-de-bien-manger.webp',
    description: 'Bienvenue chez Yomi Fast Food',
  },
  {
    division: 'fast-food',
    titre: 'Une petite faim ?',
    video: '/videos/fast-food-petite-faim.mp4',
    apercu: '/videos/fast-food-petite-faim.webp',
    description: 'De la fringale à la commande',
  },
  {
    division: 'fast-food',
    titre: 'Le défi du repas gourmand',
    video: '/videos/fast-food-defi-repas-gourmand.mp4',
    apercu: '/videos/fast-food-defi-repas-gourmand.webp',
    description: 'Un repas à partager, en duo',
  },
  {
    division: 'school',
    titre: 'Excel : RECHERCHEV',
    video: '/videos/school-excel-recherchev.mp4',
    apercu: '/videos/school-excel-recherchev.webp',
    description: 'Retrouver un prix dans un tableau',
  },
  {
    division: 'school',
    titre: 'Power BI : CALCULATE',
    video: '/videos/school-power-bi-calculate.mp4',
    apercu: '/videos/school-power-bi-calculate.webp',
    description: 'La fonction expliquée par l’exemple',
  },
  {
    division: 'school',
    titre: '5 choses que l’IA peut faire pour toi',
    video: '/videos/school-ia-cinq-choses.mp4',
    apercu: '/videos/school-ia-cinq-choses.webp',
    description: 'Rédiger, organiser, analyser, créer, apprendre',
  },
];

/**
 * Emplacements de démonstration, étiquetés comme tels sur le site.
 * Passez à `false` pour les masquer tous.
 */
export const afficherDemonstrations = true;

export const demonstrations: Record<DivisionId, { titre: string; video: string }> = {
  immo: { titre: 'Emplacement vidéo Yomi Immo', video: '/videos/demo-immo.mp4' },
  'fast-food': { titre: 'Emplacement vidéo Yomi Fast Food', video: '/videos/demo-fast-food.mp4' },
  cosmetic: { titre: 'Emplacement vidéo Yomi Cosmetique', video: '/videos/demo-cosmetic.mp4' },
  school: { titre: 'Emplacement vidéo Yomi Skool', video: '/videos/demo-school.mp4' },
};
