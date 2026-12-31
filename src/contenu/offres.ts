export interface Offre {
  nom: string;
  /** Prix affiché en grand, ou une formule comme « On en parle ». */
  prix: string;
  /** Affiché à côté du prix, ex. « par mois ». */
  periode?: string;
  pour: string;
  intro: string;
  contenu: string[];
  bouton: string;
  messageWhatsApp: string;
}

/** Prix fixés par le client le 31 décembre 2026. */
export const offres: Offre[] = [
  {
    nom: 'Pack Création publicitaire',
    prix: '250 000 GNF',
    periode: 'par mois',
    pour: 'Vous voulez des contenus, et vous les publiez vous-même.',
    intro: 'Ce pack comprend :',
    contenu: ['1 vidéo par jour, 5 jours par semaine', 'Réseau social : Facebook ou TikTok', 'Visuels', 'Fichiers livrés prêts à publier', 'Adaptation à votre besoin'],
    bouton: 'Commander ce pack',
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par le Pack Création publicitaire à 250 000 GNF par mois (1 vidéo par jour, 5 jours par semaine). J’aimerais le commander et en savoir plus.',
  },
  {
    nom: 'Pack Communication digitale',
    prix: '500 000 GNF',
    periode: 'par mois',
    pour: 'Vous voulez aller plus loin et déléguer votre présence en ligne.',
    intro: 'Ce pack comprend :',
    contenu: ['2 vidéos par jour, 5 jours par semaine', 'Réseaux sociaux : Facebook et TikTok', 'Visuels et publications', 'Gestion des pages et comptes', 'Programmation et publication', 'Messages et commentaires'],
    bouton: 'Commander ce pack',
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par le Pack Communication digitale à 500 000 GNF par mois (2 vidéos par jour, 5 jours par semaine). J’aimerais le commander et en savoir plus.',
  },
  {
    nom: 'Solutions sur mesure',
    prix: 'On en parle',
    pour: 'Votre entreprise, marque ou organisation a un besoin spécifique.',
    intro: 'Défini après un échange :',
    contenu: ['Analyse de votre besoin', 'Prestation composée pour vous', 'Proposition commerciale dédiée'],
    bouton: 'Discuter de mon projet',
    messageWhatsApp:
      'Bonjour Yomi Studio, j’ai un projet de communication avec des besoins spécifiques. J’aimerais en discuter avec vous pour une solution sur mesure.',
  },
];
