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
  // {
  //   division: 'immo',
  //   titre: 'Visite d’un appartement témoin',
  //   video: '/videos/immo-appartement.mp4',
  //   apercu: '/videos/immo-appartement.jpg',
  // },
];

/**
 * Emplacements de démonstration, étiquetés comme tels sur le site.
 * Passez à `false` pour les masquer tous.
 */
export const afficherDemonstrations = true;

export const demonstrations: Record<DivisionId, { titre: string; video: string }> = {
  immo: { titre: 'Emplacement vidéo Yomi Immo', video: '/videos/demo-immo.mp4' },
  'fast-food': { titre: 'Emplacement vidéo Yomi Fast Food', video: '/videos/demo-fast-food.mp4' },
  cosmetic: { titre: 'Emplacement vidéo Yomi Cosmetic', video: '/videos/demo-cosmetic.mp4' },
  school: { titre: 'Emplacement vidéo Yomi School', video: '/videos/demo-school.mp4' },
};
