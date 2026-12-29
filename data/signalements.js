/* ==========================================================================
   Ecoville Rabat — Données de démonstration (signalements, catégories, statuts)
   --------------------------------------------------------------------------
   Remarque importante : ces données sont entièrement fictives et servent
   uniquement à la démonstration pédagogique de la plateforme.

   Remplacement des images provisoires :
   Chaque catégorie pointe vers un visuel SVG dans « assets/images/ ».
   Lorsque vous aurez vos photographies réelles, il suffira de les placer
   dans ce dossier et de mettre à jour le champ « defaultImage » / « photo ».
   ========================================================================== */

window.Ecoville = window.Ecoville || {};

/**
 * Les 6 catégories de pollution reconnues par la plateforme.
 */
window.Ecoville.CATEGORIES = [
  {
    id: 'dechets',
    label: 'Déchets',
    icon: 'trash-2',
    shortDescription: 'Dépôts sauvages, bacs débordants, tri sélectif…',
    description: 'Dépôts sauvages, bacs débordants, encombrants ou absence de tri sélectif sur la voie publique.',
    autoriteCompetente: 'Commune de Rabat — Services de propreté urbaine',
    cardImage: 'assets/images/dechets.avif',
    defaultImage: 'assets/images/demo-dechets.svg'
  },
  {
    id: 'eau',
    label: "Pollution de l'eau",
    icon: 'droplets',
    shortDescription: 'Rejets liquides, eaux usées, eau contaminée…',
    description: 'Rejets liquides suspects, canalisations endommagées ou eaux stagnantes à proximité des zones urbaines.',
    autoriteCompetente: 'REDAL & Agence du Bassin Hydraulique du Bouregreg et de la Chaouia',
    cardImage: 'assets/images/pollution_l_eau.png',
    defaultImage: 'assets/images/demo-eau.svg'
  },
  {
    id: 'air',
    label: "Pollution de l'air",
    icon: 'wind',
    shortDescription: 'Fumées persistantes, poussières, qualité de l’air…',
    description: 'Fumées persistantes, brûlage illégal de déchets, poussières de chantier ou odeurs gênantes.',
    autoriteCompetente: 'Département du Développement Durable — Police de l’environnement',
    cardImage: 'assets/images/pollution_autre.jpg',
    defaultImage: 'assets/images/demo-air.svg'
  },
  {
    id: 'littoral',
    label: 'Pollution du littoral',
    icon: 'waves',
    shortDescription: 'Déchets sur les plages, pollution marine…',
    description: 'Déchets plastiques sur les plages, résidus d’hydrocarbures ou dégradations le long de la côte.',
    autoriteCompetente: 'Commune de Rabat & Département du Développement Durable',
    cardImage: 'assets/images/pollution_littoral.jpg',
    defaultImage: 'assets/images/demo-littoral.svg'
  },
  {
    id: 'sonore',
    label: 'Nuisances sonores',
    icon: 'volume-2',
    shortDescription: 'Bruits excessifs, travaux hors horaires…',
    description: 'Bruits excessifs répétés, travaux hors horaires autorisés ou nuisances nocturnes en zone résidentielle.',
    autoriteCompetente: 'Autorités locales & Police administrative (Commune de Rabat)',
    cardImage: 'assets/images/Nuisances-sonores-comment-influencent-elles-la-valeur-des-biens-immobiliers-.jpg',
    defaultImage: 'assets/images/demo-sonore.svg'
  },
  {
    id: 'autres',
    label: 'Autres problèmes',
    icon: 'more-horizontal',
    shortDescription: 'Tout autre problème environnemental…',
    description: 'Dégradation d’espaces verts, affichage sauvage ou toute autre atteinte au cadre de vie urbain.',
    autoriteCompetente: 'Commune de Rabat — Services des espaces verts et cadre de vie',
    cardImage: 'assets/images/Pollution.jpg',
    defaultImage: 'assets/images/demo-autres.svg'
  }
];

/**
 * Statuts de traitement d'un signalement.
 */
window.Ecoville.STATUTS = {
  en_attente: {
    id: 'en_attente',
    label: 'En attente',
    badgeClass: 'badge--pending',
    icon: 'clock'
  },
  en_cours: {
    id: 'en_cours',
    label: 'En cours de traitement',
    badgeClass: 'badge--progress',
    icon: 'loader-circle'
  },
  traite: {
    id: 'traite',
    label: 'Traité',
    badgeClass: 'badge--resolved',
    icon: 'check-circle-2'
  }
};

/**
 * Quartiers de Rabat utilisés pour le référencement et la carte interactive.
 */
window.Ecoville.QUARTIERS_RABAT = [
  { name: 'Agdal', lat: 33.9986, lng: -6.8498 },
  { name: 'Hassan', lat: 34.0209, lng: -6.8306 },
  { name: 'Hay Riad', lat: 33.9565, lng: -6.8686 },
  { name: 'Souissi', lat: 33.9721, lng: -6.8312 },
  { name: 'Océan', lat: 34.0252, lng: -6.8477 },
  { name: 'Médina', lat: 34.0258, lng: -6.8364 },
  { name: 'Yacoub El Mansour', lat: 33.9971, lng: -6.8856 },
  { name: 'Takaddoum', lat: 33.9806, lng: -6.8178 },
  { name: 'Akkari', lat: 34.0117, lng: -6.8648 },
  { name: 'Les Orangers', lat: 34.0156, lng: -6.8479 },
  { name: 'Vallée du Bouregreg', lat: 34.0235, lng: -6.8185 }
];

/**
 * Jeu initial de 9 signalements réalistes pour alimenter la démonstration :
 * - 4 traités
 * - 2 en cours de traitement
 * - 3 en attente
 */
window.Ecoville.DEMO_SIGNALEMENTS = [
  {
    id: 'SR-2026-001',
    titre: 'Dépôt sauvage près du boulevard Fal Ould Oumeir',
    categorie: 'dechets',
    description: 'Accumulation de cartons, de sacs plastiques et de petits encombrants à côté des conteneurs collectifs depuis trois jours.',
    quartier: 'Agdal',
    adresse: 'Angle Boulevard Fal Ould Oumeir et Rue Oued Ziz, Agdal',
    latitude: 33.9994,
    longitude: -6.8476,
    photo: 'assets/images/dechets.avif',
    dateCreation: '2026-09-14T09:30:00Z',
    statut: 'traite',
    dateMiseAJour: '2026-09-16T15:10:00Z',
    noteAgent: 'Collecte exceptionnelle effectuée et bacs remis en état.',
    photoApres: 'assets/images/Avenue-Mohamed-V-Rabat.jpg'
  },
  {
    id: 'SR-2026-002',
    titre: 'Déchets plastiques en bordure de la plage de Rabat',
    categorie: 'littoral',
    description: 'Bouteilles, filets usagés et emballages concentrés près de la zone rocheuse après la marée haute du week-end.',
    quartier: 'Océan',
    adresse: 'Corniche de l’Océan, proximité de la plage municipale',
    latitude: 34.0312,
    longitude: -6.8421,
    photo: 'assets/images/pollution_littoral.jpg',
    dateCreation: '2026-09-28T16:45:00Z',
    statut: 'traite',
    dateMiseAJour: '2026-10-01T11:20:00Z',
    noteAgent: 'Ratissage et évacuation des résidus plastiques réalisés.',
    photoApres: 'assets/images/demo-littoral-apres.svg'
  },
  {
    id: 'SR-2026-003',
    titre: 'Brûlage nocturne de déchets végétaux et plastiques',
    categorie: 'air',
    description: 'Dégagement récurrent de fumées épaisses et d’odeurs irritantes en début de soirée à proximité d’un terrain non clôturé.',
    quartier: 'Takaddoum',
    adresse: 'Avenue de la Liberté, secteur Est, Takaddoum',
    latitude: 33.9815,
    longitude: -6.8162,
    photo: 'assets/images/pollution_autre.jpg',
    dateCreation: '2026-10-11T19:15:00Z',
    statut: 'traite',
    dateMiseAJour: '2026-10-14T10:05:00Z',
    noteAgent: 'Constat effectué et sensibilisation des riverains sur l’interdiction du brûlage à l’air libre.',
    photoApres: 'assets/images/environnement.jpg'
  },
  {
    id: 'SR-2026-004',
    titre: 'Stagnation d’eaux usées à proximité d’un regard',
    categorie: 'eau',
    description: 'Écoulement persistant sur la chaussée créant de fortes odeurs et gênant le passage des piétons devant l’arrêt de bus.',
    quartier: 'Yacoub El Mansour',
    adresse: 'Avenue Al Kifah, proximité arrêt tramway',
    latitude: 33.9968,
    longitude: -6.8842,
    photo: 'assets/images/pollution_l_eau.png',
    dateCreation: '2026-10-25T08:40:00Z',
    statut: 'en_cours',
    dateMiseAJour: '2026-10-27T14:00:00Z',
    noteAgent: 'Signalement transmis à l’équipe technique d’assainissement pour diagnostic.',
    photoApres: ''
  },
  {
    id: 'SR-2026-005',
    titre: 'Nuisances sonores liées à des travaux tardifs',
    categorie: 'sonore',
    description: 'Utilisation d’engins bruyants au-delà de 22h plusieurs soirs consécutifs dans une rue résidentielle calme.',
    quartier: 'Hassan',
    adresse: 'Rue Abdelmoumen, quartier Hassan',
    latitude: 34.0195,
    longitude: -6.8321,
    photo: 'assets/images/Nuisances-sonores-comment-influencent-elles-la-valeur-des-biens-immobiliers-.jpg',
    dateCreation: '2026-11-06T22:10:00Z',
    statut: 'traite',
    dateMiseAJour: '2026-11-08T09:45:00Z',
    noteAgent: 'Rappel des horaires réglementaires effectué auprès du responsable de chantier.',
    photoApres: 'assets/images/espace_vert.jpg'
  },
  {
    id: 'SR-2026-006',
    titre: 'Bac de recyclage endommagé dans un parc public',
    categorie: 'autres',
    description: 'Un bac de tri sélectif est renversé et fissuré près de l’allée centrale, provoquant l’éparpillement des papiers et canettes.',
    quartier: 'Hay Riad',
    adresse: 'Parc urbain, Avenue Annakhil, Hay Riad',
    latitude: 33.9578,
    longitude: -6.8671,
    photo: 'assets/images/Pollution.jpg',
    dateCreation: '2026-11-18T11:25:00Z',
    statut: 'en_cours',
    dateMiseAJour: '2026-11-20T16:30:00Z',
    noteAgent: 'Remplacement du mobilier planifié dans la tournée hebdomadaire.',
    photoApres: ''
  },
  {
    id: 'SR-2026-007',
    titre: 'Gravats abandonnés sur un trottoir piéton',
    categorie: 'dechets',
    description: 'Sacs de gravats de chantier déposés au coin de la rue depuis plus d’une semaine, bloquant l’accès aux personnes à mobilité réduite.',
    quartier: 'Akkari',
    adresse: 'Rue de l’Unité Africaine, Akkari',
    latitude: 34.0124,
    longitude: -6.8639,
    photo: 'assets/images/dechets.avif',
    dateCreation: '2026-12-03T10:00:00Z',
    statut: 'en_attente',
    dateMiseAJour: '2026-12-03T10:00:00Z',
    noteAgent: '',
    photoApres: ''
  },
  {
    id: 'SR-2026-008',
    titre: 'Déchets flottants sur les berges du Bouregreg',
    categorie: 'littoral',
    description: 'Accumulation de bouteilles plastiques et de polystyrène retenus par la végétation au niveau du quai inférieur.',
    quartier: 'Vallée du Bouregreg',
    adresse: 'Esplanade des berges du Bouregreg, rive gauche',
    latitude: 34.0241,
    longitude: -6.8192,
    photo: 'assets/images/pollution_littoral.jpg',
    dateCreation: '2026-12-12T15:20:00Z',
    statut: 'en_attente',
    dateMiseAJour: '2026-12-12T15:20:00Z',
    noteAgent: '',
    photoApres: ''
  },
  {
    id: 'SR-2026-009',
    titre: 'Rejets mousseux dans un canal d’évacuation pluviale',
    categorie: 'eau',
    description: 'Présence inhabituelle d’eau savonneuse et blanchâtre s’écoulant depuis une ruelle commerçante vers le collecteur.',
    quartier: 'Médina',
    adresse: 'Avenue Mohammed V, abords de la Médina',
    latitude: 34.0251,
    longitude: -6.8358,
    photo: 'assets/images/pollution_l_eau.png',
    dateCreation: '2026-12-21T13:05:00Z',
    statut: 'en_attente',
    dateMiseAJour: '2026-12-21T13:05:00Z',
    noteAgent: '',
    photoApres: ''
  }
];
