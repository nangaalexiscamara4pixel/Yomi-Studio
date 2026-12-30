export interface Offre {
  nom: string;
  pour: string;
  intro: string;
  contenu: string[];
  bouton: string;
  messageWhatsApp: string;
}

/** Aucun prix affiché : les tarifs sont communiqués dans le devis. */
export const offres: Offre[] = [
  {
    nom: 'Pack Création publicitaire',
    pour: 'Vous voulez des contenus, et vous les publiez vous-même.',
    intro: 'Selon votre devis :',
    contenu: ['Vidéos publicitaires', 'Visuels', 'Fichiers livrés prêts à publier', 'Adaptation à votre besoin'],
    bouton: 'Commander une vidéo publicitaire',
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par le Pack Création publicitaire. J’aimerais commander une vidéo publicitaire et recevoir un devis.',
  },
  {
    nom: 'Pack Communication digitale',
    pour: 'Vous voulez aller plus loin et déléguer votre présence en ligne.',
    intro: 'Selon les besoins définis ensemble :',
    contenu: ['Vidéos, visuels et publications', 'Gestion des pages et comptes', 'Programmation et publication', 'Messages et commentaires', 'Publicités sponsorisées'],
    bouton: 'Demander un accompagnement',
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par le Pack Communication digitale. J’aimerais être accompagné(e) pour mes réseaux sociaux et recevoir une proposition.',
  },
  {
    nom: 'Solutions sur mesure',
    pour: 'Votre entreprise, marque ou organisation a un besoin spécifique.',
    intro: 'Défini après un échange :',
    contenu: ['Analyse de votre besoin', 'Prestation composée pour vous', 'Proposition commerciale dédiée'],
    bouton: 'Discuter de mon projet',
    messageWhatsApp:
      'Bonjour Yomi Studio, j’ai un projet de communication avec des besoins spécifiques. J’aimerais en discuter avec vous pour une solution sur mesure.',
  },
];
