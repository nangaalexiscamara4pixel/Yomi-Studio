import { site } from './site';

export const messageGeneral =
  'Bonjour Yomi Studio, je viens de visiter votre site et je souhaite discuter d’un projet de communication digitale.';

/** Numéro réduit à ses chiffres, comme l'exige wa.me. */
export const numero = site.whatsapp.replace(/\D/g, '').replace(/^00/, '');
export const numeroValide = /^\d{8,15}$/.test(numero);

/**
 * Tant que le numéro n'est pas renseigné, le lien ouvre WhatsApp avec le
 * message prêt, mais c'est le visiteur qui doit choisir le destinataire.
 */
export const baseWhatsApp = `https://wa.me/${numeroValide ? numero : ''}`;
/** Tous les numéros à afficher, le principal en premier. */
export const numeros = [site.whatsapp, ...site.autresNumeros].filter(Boolean);
export const lienVers = (n: string, message: string = messageGeneral) =>
  `https://wa.me/${n.replace(/\D/g, '').replace(/^00/, '')}?text=${encodeURIComponent(message)}`;

export const lienWhatsApp = (message: string = messageGeneral) =>
  `${baseWhatsApp}?text=${encodeURIComponent(message)}`;
