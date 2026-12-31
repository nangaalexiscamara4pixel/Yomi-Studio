/**
 * INFORMATIONS DE CONTACT — le seul endroit à modifier.
 * Laissez '' tant qu'une information n'est pas connue : l'élément
 * correspondant est masqué sur le site en ligne (aucun lien cassé) et
 * signalé « à compléter » quand vous travaillez en local (npm run dev).
 */
export const site = {
  nom: 'Yomi Studio',

  /** Numéro WhatsApp principal, au format international : tous les boutons et le formulaire l'utilisent. */
  whatsapp: '+224 610 32 44 03',

  /** Autres numéros WhatsApp, affichés dans la section Contact et le pied de page. */
  autresNumeros: ['+40 757 256 574'],

  /** Adresse e-mail professionnelle. */
  email: 'nangaalexiscamara4@gmail.com',

  /** Liens complets, ex. 'https://www.facebook.com/votre-page' */
  reseaux: {
    Facebook: '',
    Instagram: '',
    TikTok: '',
    LinkedIn: 'https://www.linkedin.com/in/nanga-alexis-camara-292045242',
    Portfolio: 'https://portfolio-nanga.vercel.app/',
  },

  /** Adresse du site une fois en ligne, ex. 'https://www.votre-domaine.com' */
  url: '',

  /**
   * Logo officiel. Déposez le fichier dans /public (ex. /logo.svg) puis
   * indiquez son chemin ici. Vide = logo typographique provisoire.
   * `logoClair` est la version à utiliser sur fond foncé (en-tête, pied de page).
   */
  logoClair: '',
};

/** Balises SEO de la page d'accueil. */
export const seo = {
  titre: 'Yomi Studio | Vidéos publicitaires et communication digitale en Guinée',
  description:
    'Studio créatif en Guinée : création de vidéos publicitaires, visuels et gestion des réseaux sociaux pour les entreprises. Collaboration à distance en Afrique francophone.',
};
