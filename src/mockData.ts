import { CourseLevel, ExamSession, DrivingPackage, CalendarEvent, Testimonial } from './types';

export const courseLevels: CourseLevel[] = [
  {
    id: 'a1',
    name: 'A1',
    price: '110.000 FCFA',
    duration: '8 semaines / weeks',
    startDate: '02 Juin 2026 / June 2nd, 2026',
    descriptionFr: 'Introduction complète à l\'allemand pour débutants absolus. Structure de phrases simples, dialogues quotidiens.',
    descriptionEn: 'Complete introduction to German for absolute beginners. Basic sentence structures, daily conversational scenarios.'
  },
  {
    id: 'a2',
    name: 'A2',
    price: '110.000 FCFA',
    duration: '8 semaines / weeks',
    startDate: '08 Juin 2026 / June 8th, 2026',
    descriptionFr: 'Communication élémentaire, expressions familières, description d\'activités de loisir, travail et environnement immédiat.',
    descriptionEn: 'Elementary communication, familiar expressions, descriptions of hobbies, personal background and work routines.'
  },
  {
    id: 'b1',
    name: 'B1',
    price: '110.000 FCFA',
    duration: '10 semaines / weeks',
    startDate: '15 Juin 2026 / June 15th, 2026',
    descriptionFr: 'Niveau clé pour l\'autonomie en Allemagne. Raconter des événements, exprimer des souhaits, comprendre des conversations standard.',
    descriptionEn: 'The core level for German autonomy. Talk about events, express dreams, understand standard slow spoken German.'
  },
  {
    id: 'b2',
    name: 'B2',
    price: '110.000 FCFA',
    duration: '10 semaines / weeks',
    startDate: '19 Juin 2026 / June 19th, 2026',
    descriptionFr: 'Compétence linguistique avancée. Comprendre des sujets complexes et argumenter de manière spontanée et fluide.',
    descriptionEn: 'Advanced linguistic proficiency. Seamless integration with native speakers and technical arguments in your field.'
  },
  {
    id: 'c1',
    name: 'C1',
    price: '110.000 FCFA',
    duration: '12 semaines / weeks',
    startDate: '25 Juin 2026 / June 25th, 2026',
    descriptionFr: 'Maîtrise professionnelle. Expression fluide et structurée sur des thèmes complexes à but universitaire ou professionnel.',
    descriptionEn: 'Professional mastery. Clear, well-structured exposition about complex subjects for university or high-level job pursuits.'
  },
  {
    id: 'c2',
    name: 'C2',
    price: '120.000 FCFA',
    duration: '12 semaines / weeks',
    startDate: 'Sur Demande / On Demand',
    descriptionFr: 'Niveau bilingue d\'excellence. Compréhension sans effort de pratiquement tout ce qui est lu ou entendu.',
    descriptionEn: 'Bilingual excellence. Effortless comprehension of virtually everything heard or read with subtle nuances.'
  }
];

export const examSessions: ExamSession[] = [
  {
    id: 'ex-1',
    type: 'Goethe',
    date: '2026-06-15',
    registrationDeadline: '2026-05-30',
    price: '120.000 FCFA',
    spotsLeft: 5
  },
  {
    id: 'ex-2',
    type: 'ÖSD',
    date: '2026-06-18',
    registrationDeadline: '2026-06-02',
    price: '125.000 FCFA',
    spotsLeft: 8
  },
  {
    id: 'ex-3',
    type: 'telc',
    date: '2026-06-28',
    registrationDeadline: '2026-06-10',
    price: '130.000 FCFA',
    spotsLeft: 3
  },
  {
    id: 'ex-4',
    type: 'Goethe',
    date: '2026-07-12',
    registrationDeadline: '2026-06-25',
    price: '120.000 FCFA',
    spotsLeft: 12
  }
];

export const drivingPackages: DrivingPackage[] = [
  {
    id: 'drv-b',
    category: 'Permis B (Véhicules légers)',
    titleFr: 'Permis de Conduire Catégorie B',
    titleEn: 'Category B Driver\'s License',
    priceFr: 'Tarif promotionnel attractif',
    priceEn: 'Attractive promotional rates',
    durationFr: '30 jours chrono (Normal ou Accéléré)',
    durationEn: '30 days flat (Standard or Quick Track)',
    detailsFr: [
      'Formation complète de zéro à expert',
      'Le service de base inclus (Cours de Code + Pratique)',
      'Formation normale ou accélérée au choix',
      'Option sur-mesure pour professionnels',
      'Accès rapide à l\'examen officiel'
    ],
    detailsEn: [
      'Comprehensive zero to expert course curriculum',
      'Core package covers theoretical code + practical driving',
      'Choice between standard and rapid track layouts',
      'Tailored lessons for busy desk professionals',
      'Fast-track reservation for official driving test'
    ]
  },
  {
    id: 'drv-a',
    category: 'Permis A (Motos)',
    titleFr: 'Permis Moto Catégorie A',
    titleEn: 'Category A Motorcycle License',
    priceFr: 'Sur devis rapide',
    priceEn: 'On quick quotation',
    durationFr: '2 à 3 semaines',
    durationEn: '2 to 3 weeks',
    detailsFr: [
      'Apprentissage sur motos légères et gros cubes',
      'Maîtrise de la conduite en milieu urbain dense',
      'Code de la route spécifique deux roues',
      'Matériel de sécurité individuel fourni lors des séances'
    ],
    detailsEn: [
      'Training on light and heavy-displacement motorcycles',
      'Mastery of dense urban environment driving',
      'Specific 2-wheeler traffic regulations training',
      'Individual protective accessories provided during practice'
    ]
  },
  {
    id: 'drv-c',
    category: 'Permis C (Poids Lourds)',
    titleFr: 'Permis Poids Lourds Catégorie C',
    titleEn: 'Category C Heavy Truck License',
    priceFr: 'Devis sur mesure',
    priceEn: 'Custom quote',
    durationFr: '4 à 6 semaines',
    durationEn: '4 to 6 weeks',
    detailsFr: [
      'Manœuvres sur camions de transport de marchandises',
      'Apprentissage du gabarit et sécurité remorque',
      'Réglementation sociale européenne et nationale africaine',
      'Moniteurs expérimentés en conduite logistique'
    ],
    detailsEn: [
      'Heavy freight transport truck handling and maneuvers',
      'Vehicle clearance and towing safety constraints',
      'Regional cargo regulations study',
      'Highly certified professional heavy-rig trainers'
    ]
  }
];

export const calendarEvents: CalendarEvent[] = [
  {
    id: 'ev-1',
    titleFr: 'Rentrée Officielle Niveau A1 (Allemand)',
    titleEn: 'Official A1 Level Term Start (German)',
    date: '2026-06-02',
    type: 'level_start',
    descriptionFr: 'Début des cours collectifs du matin et du soir à Biyem-Assi.',
    descriptionEn: 'Start of morning & evening group lessons on-campus.'
  },
  {
    id: 'ev-2',
    titleFr: 'Session Officielle Examen Goethe B1/B2',
    titleEn: 'Goethe B1/B2 Official Examination Session',
    date: '2026-06-15',
    type: 'exam',
    descriptionFr: 'Début des épreuves écrites et orales de Goethe.',
    descriptionEn: 'Beginning of official Goethe written and oral exercises.'
  },
  {
    id: 'ev-3',
    titleFr: 'Session Officielle Examen ÖSD (Tous niveaux)',
    titleEn: 'Official ÖSD Examination Session (All Levels)',
    date: '2026-06-18',
    type: 'exam',
    descriptionFr: 'Inscriptions au secrétariat face Hôtel Prestige.',
    descriptionEn: 'In-person registration required at Biyem-Assi campus.'
  },
  {
    id: 'ev-4',
    titleFr: 'Lancement Formation Permis B - Session Standard',
    titleEn: 'Launch of Category B Driver License - Regular Session',
    date: '2026-06-05',
    type: 'driving_class',
    descriptionFr: 'Début des cours théoriques du Code de la Route.',
    descriptionEn: 'Start of the highway code theoretical modules.'
  },
  {
    id: 'ev-5',
    titleFr: 'Rentrée Niveau B1 Allemand',
    titleEn: 'German B1 Level Cohort Launch',
    date: '2026-06-15',
    type: 'level_start',
    descriptionFr: 'Classes intensives pour l\'autonomie à l\'étranger.',
    descriptionEn: 'Intensive schedule for foreign study pathway success.'
  },
  {
    id: 'ev-6',
    titleFr: 'Examen Blanc Interne de Préparation',
    titleEn: 'Internal Mock Practice Exam Prep',
    date: '2026-05-28',
    type: 'level_start',
    descriptionFr: 'Mise en situation réelle gratuite pour nos élèves inscrits.',
    descriptionEn: 'Free standard practice simulations for all enrolled students.'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Kevin Doumbé',
    roleFr: 'Étudiant à Munich, Allemagne',
    roleEn: 'Student based in Munich, Germany',
    textFr: 'Grâce à Grüss Gott, j\'ai obtenu mon niveau B2 du premier coup et mon visa d\'études a été accepté en un temps record. Une école extraordinaire !',
    textEn: 'Thanks to Grüss Gott, I passed my B2 level exam on the first attempt and got my student visa approved in record time. A marvelous institute!',
    rating: 5
  },
  {
    name: 'Amandine Ngo',
    roleFr: 'Conductrice certifiée (Permis B)',
    roleEn: 'Certified Drive (Category B License)',
    textFr: 'La promesse est tenue : permis B obtenu en 30 jours ! Les moniteurs sont d\'une patience exemplaire et très pédagogues pour les débutants.',
    textEn: 'They kept their promise: Category B license in 30 days flat! The road instructors are extremely patient and helpful for complete beginners.',
    rating: 5
  },
  {
    name: 'Christian Kamdem',
    roleFr: 'Diplômé Niveau C1',
    roleEn: 'Advanced C1 Level Alumnus',
    textFr: 'L\'encadrement pour préparer l\'examen ÖSD est le meilleur sur Yaoundé. Les examens blancs chaque semaine ont fait toute la différence !',
    textEn: 'My exam preparation coaching here was the best in Yaoundé. The weekly simulated practice test was what secured my absolute success!',
    rating: 5
  }
];
