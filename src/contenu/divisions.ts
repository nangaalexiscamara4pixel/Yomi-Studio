import type { ImageMetadata } from 'astro';
import immo from '../assets/divisions/immo.jpg';
import personnageImmo from '../assets/divisions/immo-personnage.webp';
import food from '../assets/divisions/fast-food.jpg';
import personnageFood from '../assets/divisions/fast-food-personnage.webp';
import cosmetic from '../assets/divisions/cosmetic.jpg';
import personnageCosmetic from '../assets/divisions/cosmetic-personnage.webp';
import school from '../assets/divisions/school.jpg';
import personnageSchool from '../assets/divisions/school-personnage.webp';

export type DivisionId = 'immo' | 'fast-food' | 'cosmetic' | 'school';

export interface Division {
  id: DivisionId;
  /** Adresse de la page : /yomi-immo */
  slug: string;
  nom: string;
  /** Libellé court (accueil) et libellé du filtre des réalisations. */
  court: string;
  secteur: string;
  image: ImageMetadata;
  alt: string;
  /** Personnage de la division, sur fond transparent. Facultatif : remplace l'image de plateau. */
  personnage?: { image: ImageMetadata; alt: string };
  accroche: string;
  specialite: string;
  resume: string;
  prestations: string[];
  publics: string[];
  /** Page dédiée : ce que la division apporte concrètement. */
  approche: { titre: string; texte: string }[];
  messageWhatsApp: string;
  seo: { titre: string; description: string };
}

/** Les couleurs de chaque division se règlent dans src/styles/tokens.css */
export const divisions: Division[] = [
  {
    id: 'immo',
    slug: 'yomi-immo',
    nom: 'Yomi Immo',
    court: 'Immo',
    secteur: 'Immobilier',
    image: immo,
    alt: 'Maquette d’un immeuble blanc à balcons et d’une petite maison au toit orange, sur fond bleu',
    personnage: {
      image: personnageImmo,
      alt: 'Le personnage de Yomi Immo : un agent souriant en costume bleu qui montre des clés',
    },
    accroche: 'Donnez plus de visibilité à vos biens immobiliers grâce à des contenus visuels professionnels et attractifs.',
    specialite: 'Communication immobilière et promotion de biens',
    resume: 'Pour présenter vos biens sous leur meilleur jour et attirer l’attention des acheteurs et des locataires.',
    prestations: [
      'Vidéos publicitaires immobilières',
      'Mise en valeur d’appartements et de maisons',
      'Présentation de terrains et de biens',
      'Contenus pour vos annonces',
      'Visuels promotionnels',
      'Accompagnement de votre communication digitale',
    ],
    publics: ['Agences immobilières', 'Promoteurs', 'Propriétaires', 'Professionnels de l’immobilier', 'Entreprises de vente et de location'],
    approche: [
      { titre: 'Montrer le bien avant la visite', texte: 'Volumes, lumière, quartier : l’acheteur ou le locataire se projette depuis son téléphone.' },
      { titre: 'Sortir du lot des annonces', texte: 'Des vidéos et des visuels soignés, au format des réseaux où vos clients cherchent.' },
      { titre: 'Installer votre nom', texte: 'Une image régulière et cohérente, qui donne confiance dans votre agence.' },
    ],
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par vos services de création de contenus publicitaires immobiliers. J’aimerais vous présenter mon projet et recevoir des informations.',
    seo: {
      titre: 'Yomi Immo | Vidéo publicitaire immobilière et visuels pour vos biens',
      description:
        'Vidéos publicitaires immobilières, visuels et contenus d’annonces pour agences, promoteurs et propriétaires en Guinée et en Afrique francophone.',
    },
  },
  {
    id: 'fast-food',
    slug: 'yomi-fast-food',
    nom: 'Yomi Fast Food',
    court: 'Fast Food',
    secteur: 'Restauration / Fast Food',
    image: food,
    alt: 'Double burger généreux avec fromage fondant et cornet de frites, sur fond jaune',
    personnage: {
      image: personnageFood,
      alt: 'Le personnage de Yomi Fast Food : une hôtesse souriante en tablier orange, les bras ouverts',
    },
    accroche: 'Faites saliver vos futurs clients avant même leur première commande.',
    specialite: 'Promotion des restaurants et activités alimentaires',
    resume: 'Pour donner envie de vos plats, annoncer vos offres et faire connaître votre adresse.',
    prestations: [
      'Vidéos publicitaires pour vos plats',
      'Présentation de vos menus',
      'Promotion de vos offres spéciales',
      'Visuels publicitaires',
      'Gestion de vos réseaux sociaux',
      'Publicités sponsorisées',
    ],
    publics: ['Restaurants', 'Fast-foods', 'Snacks', 'Services de livraison', 'Vendeurs de nourriture', 'Marques alimentaires'],
    approche: [
      { titre: 'L’appétit d’abord', texte: 'Gros plans, textures, vapeur, croustillant : le plat est la vedette de chaque image.' },
      { titre: 'Une offre comprise en un regard', texte: 'Menu, promotion, nouveauté : le client sait quoi commander et comment.' },
      { titre: 'Une présence qui rappelle votre adresse', texte: 'Des publications régulières pour rester en tête au moment où la faim arrive.' },
    ],
    messageWhatsApp:
      'Bonjour Yomi Studio, je souhaite promouvoir mon restaurant / activité alimentaire avec des contenus publicitaires. J’aimerais discuter de vos services.',
    seo: {
      titre: 'Yomi Fast Food | Publicité restaurant, vidéos de plats et menus',
      description:
        'Publicité pour restaurants, fast-foods et livraison : vidéos de plats, visuels de menus, offres spéciales et réseaux sociaux. Guinée et Afrique francophone.',
    },
  },
  {
    id: 'cosmetic',
    slug: 'yomi-cosmetique',
    nom: 'Yomi Cosmetique',
    court: 'Cosmetique',
    secteur: 'Cosmétique',
    image: cosmetic,
    alt: 'Flacon compte-gouttes, pot de crème et tube de soin sur un podium rose',
    personnage: {
      image: personnageCosmetic,
      alt: 'Le personnage de Yomi Cosmetique : une femme souriante au bandeau orange et à la robe violette',
    },
    accroche: 'Faites rayonner votre marque avec des contenus créatifs qui valorisent vos produits.',
    specialite: 'Communication beauté et soins personnels',
    resume: 'Pour présenter vos produits et vos gammes avec l’élégance que votre marque mérite.',
    prestations: [
      'Vidéos publicitaires pour vos produits',
      'Présentation de produits cosmétiques',
      'Visuels promotionnels',
      'Mise en valeur de vos gammes',
      'Contenus et gestion de vos réseaux sociaux',
      'Publicités sponsorisées',
    ],
    publics: ['Boutiques de cosmétiques', 'Marques de beauté', 'Vendeurs de produits de soins', 'Entreprises de skincare', 'Marques de soins personnels'],
    approche: [
      { titre: 'Le produit comme objet de désir', texte: 'Lumière, matière, packaging : chaque détail est mis en scène.' },
      { titre: 'Une gamme lisible', texte: 'Vos clientes et clients repèrent vite le produit qui leur correspond.' },
      { titre: 'Un discours honnête', texte: 'Nous valorisons vos produits sans promesse médicale ni résultat garanti.' },
    ],
    messageWhatsApp:
      'Bonjour Yomi Studio, je souhaite valoriser mes produits cosmétiques grâce à des contenus publicitaires. Pourrions-nous discuter de mon besoin ?',
    seo: {
      titre: 'Yomi Cosmetique | Publicité cosmétique, vidéos et visuels beauté',
      description:
        'Publicité cosmétique : vidéos produits, visuels promotionnels et réseaux sociaux pour boutiques et marques de beauté en Guinée et en Afrique francophone.',
    },
  },
  {
    id: 'school',
    slug: 'yomi-skool',
    nom: 'Yomi Skool',
    court: 'Skool',
    secteur: 'Éducation / Formation',
    image: school,
    alt: 'Pile de livres surmontée d’une toque de diplômé, avec crayons et pomme, sur fond vert',
    personnage: {
      image: personnageSchool,
      alt: 'Le personnage de Yomi Skool : un présentateur souriant en gilet orange, un ordinateur portable à la main',
    },
    accroche: 'Transformez vos connaissances en contenus éducatifs clairs, créatifs et engageants.',
    specialite: 'Contenus éducatifs et formation',
    resume: 'Pour transmettre un savoir, expliquer un sujet ou présenter une formation avec clarté.',
    prestations: [
      'Vidéos éducatives',
      'Contenus pédagogiques',
      'Supports visuels éducatifs',
      'Présentation de formations',
      'Contenus explicatifs',
      'Accompagnement de projets de communication éducative',
    ],
    publics: ['Écoles et centres de formation', 'Formateurs et enseignants', 'Porteurs de projets éducatifs', 'Organisations qui transmettent un savoir'],
    approche: [
      { titre: 'Une idée à la fois', texte: 'Nous découpons votre sujet pour qu’il se comprenne et se retienne.' },
      { titre: 'L’image au service de l’explication', texte: 'Schémas, animations, exemples : le visuel éclaire, il ne décore pas.' },
      { titre: 'Des supports réutilisables', texte: 'En cours, en ligne ou pour présenter votre formation.' },
    ],
    messageWhatsApp:
      'Bonjour Yomi Studio, je suis intéressé(e) par vos services de création de contenus éducatifs et de formation. J’aimerais avoir plus d’informations.',
    seo: {
      titre: 'Yomi Skool | Création de contenus éducatifs et vidéos de formation',
      description:
        'Création de contenus éducatifs : vidéos pédagogiques, supports visuels et présentation de formations. En Guinée et à distance en Afrique francophone.',
    },
  },
];

export const divisionParId = (id: DivisionId) => divisions.find((d) => d.id === id)!;
