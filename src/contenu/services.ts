export interface Service {
  icone: 'video' | 'visuel' | 'reseaux' | 'mesure';
  titre: string;
  benefice: string;
  details: string[];
  plateformes?: string[];
  note?: string;
}

export const services: Service[] = [
  {
    icone: 'video',
    titre: 'Vidéos publicitaires',
    benefice: 'Une vidéo ou plusieurs, conçues pour votre activité et votre objectif, livrées prêtes à être utilisées.',
    details: ['À l’unité ou en série', 'Adaptées à votre secteur', 'Livrées selon les modalités convenues'],
  },
  {
    icone: 'visuel',
    titre: 'Création de contenus visuels',
    benefice: 'Des images qui vous ressemblent et que l’on reconnaît dans un fil d’actualité.',
    details: ['Visuels publicitaires', 'Publications pour les réseaux', 'Contenus graphiques', 'Adaptation à votre identité de marque'],
  },
  {
    icone: 'reseaux',
    titre: 'Gestion des réseaux sociaux',
    benefice: 'Vos pages restent actives pendant que vous vous occupez de vos clients.',
    details: ['Création des publications', 'Programmation et publication', 'Gestion des pages et comptes', 'Messages et commentaires', 'Publicités sponsorisées'],
    plateformes: ['Facebook', 'Instagram', 'TikTok', 'LinkedIn'],
    note: 'Les plateformes et les tâches incluses sont définies avec vous, selon votre besoin.',
  },
  {
    icone: 'mesure',
    titre: 'Accompagnement personnalisé',
    benefice: 'Un besoin particulier ou un projet important ? Nous construisons la prestation avec vous.',
    details: ['Échange sur vos objectifs', 'Proposition dédiée', 'Pour entreprises, marques et organisations'],
  },
];
