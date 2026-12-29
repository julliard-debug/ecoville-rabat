/* ==========================================================================
   Ecoville Rabat — Données juridiques (Droit de l'environnement au Maroc)
   --------------------------------------------------------------------------
   Rigueur académique :
   Aucun numéro d'article précis ni barème de sanction non vérifié n'est
   inventé ici. Les références détaillées nécessitant vérification face au
   Bulletin Officiel sont explicitement signalées « À compléter ».
   ========================================================================== */

window.Ecoville = window.Ecoville || {};

window.Ecoville.DROIT_DATA = {
  rubriques: [
    { id: 'principes', label: 'Principes généraux', icon: 'compass' },
    { id: 'droits', label: 'Droits des citoyens', icon: 'shield-check' },
    { id: 'obligations', label: 'Obligations', icon: 'clipboard-check' },
    { id: 'reglementation', label: 'Textes marocains', icon: 'book-open' },
    { id: 'responsabilites', label: 'Responsabilités', icon: 'scale' },
    { id: 'sanctions', label: 'Sanctions', icon: 'gavel' },
    { id: 'autorites', label: 'Autorités & recours', icon: 'building-2' }
  ],

  principes: [
    {
      titre: 'Principe de prévention',
      description: 'Agir en amont pour éviter l’apparition des pollutions et limiter la production de déchets plutôt que de réparer uniquement les dommages.'
    },
    {
      titre: 'Principe de précaution',
      description: 'Adopter des mesures proportionnées face à un risque sérieux ou irréversible pour l’environnement, même en cas d’incertitude scientifique.'
    },
    {
      titre: 'Principe pollueur-payeur',
      description: 'Les coûts de prévention, de réduction et de réparation des pollutions incombent à la personne ou à l’activité qui les provoque.'
    },
    {
      titre: 'Participation et information',
      description: 'Associer les citoyens à la préservation du cadre de vie grâce à l’accès à l’information environnementale et au signalement.'
    },
    {
      titre: 'Développement durable',
      description: 'Concilier la croissance économique, l’équité sociale et la préservation des ressources naturelles pour les générations futures.'
    },
    {
      titre: 'Responsabilité partagée',
      description: 'L’État, les collectivités territoriales, les entreprises et les citoyens contribuent chacun à leur échelle à la protection de l’environnement.'
    }
  ],

  droits: [
    {
      titre: 'Droit à un environnement sain',
      description: 'La préservation de la qualité de l’air, de l’eau, des sols et du cadre de vie constitue un objectif majeur d’intérêt général.'
    },
    {
      titre: 'Droit à l’information environnementale',
      description: 'Les citoyens doivent pouvoir connaître l’état de leur environnement, les règles de collecte et les démarches de signalement.'
    },
    {
      titre: 'Droit de signaler une atteinte',
      description: 'Toute personne constatant un dépôt sauvage, un rejet suspect ou une nuisance peut alerter les services et autorités compétents.'
    },
    {
      titre: 'Sensibilisation et éducation',
      description: 'L’accès à la connaissance des bons gestes écologiques favorise l’engagement citoyen et la prévention durable.'
    }
  ],

  obligations: [
    {
      titre: 'Respecter les lieux et horaires de dépôt',
      description: 'Déposer les déchets ménagers uniquement dans les bacs prévus à cet effet et éviter tout abandon sur la voie publique.'
    },
    {
      titre: 'S’abstenir des dépôts sauvages et du brûlage',
      description: 'L’abandon de déchets, de gravats ou le brûlage à l’air libre portent atteinte à la santé publique et aux milieux naturels.'
    },
    {
      titre: 'Préserver la ressource en eau',
      description: 'Éviter le rejet d’huiles, de solvants ou de produits chimiques dans les canalisations et les milieux aquatiques.'
    },
    {
      titre: 'Favoriser le tri et la valorisation',
      description: 'Dans la mesure des équipements disponibles, séparer les matières recyclables pour limiter la charge des décharges.'
    }
  ],

  textes: [
    {
      id: 'loi-28-00',
      numero: 'Loi n° 28-00',
      titre: 'Loi relative à la gestion des déchets et à leur élimination',
      theme: 'Déchets',
      prioritaire: true,
      objet: 'Encadre la prévention de la nocivité des déchets, la réduction de leur production, leur collecte, leur transport, leur stockage, leur traitement et leur valorisation.',
      articlesPertinents: 'À compléter avec les numéros d’articles exacts vérifiés dans le texte publié au Bulletin Officiel (dispositions générales, obligations des détenteurs, décharges contrôlées et sanctions).',
      explicationSimplifiee: 'C’est le texte de référence au Maroc sur les déchets ménagers, assimilés, industriels, médicaux et dangereux. Il interdit les dépôts sauvages et impose une gestion organisée et contrôlée.',
      sourceLabel: 'Secrétariat Général du Gouvernement (SGG)',
      sourceUrl: 'https://www.sgg.gov.ma'
    },
    {
      id: 'loi-11-03',
      numero: 'Loi n° 11-03',
      titre: 'Loi relative à la protection et à la mise en valeur de l’environnement',
      theme: 'Protection générale',
      prioritaire: true,
      objet: 'Définit les règles générales et les principes fondamentaux destinés à protéger l’environnement contre toutes les formes de pollution et de dégradation.',
      articlesPertinents: 'À compléter avec les numéros d’articles exacts vérifiés au Bulletin Officiel (protection des sols, de l’eau, de l’air, lutte contre les nuisances sonores et régime de responsabilité).',
      explicationSimplifiee: 'Cette loi fixe le cadre transversal du droit de l’environnement au Maroc : elle couvre les différents milieux naturels et pose les bases de la prévention, du contrôle et de la réparation.',
      sourceLabel: 'Secrétariat Général du Gouvernement (SGG)',
      sourceUrl: 'https://www.sgg.gov.ma'
    },
    {
      id: 'loi-99-12',
      numero: 'Loi-cadre n° 99-12',
      titre: 'Charte nationale de l’environnement et du développement durable',
      theme: 'Cadre général',
      prioritaire: false,
      objet: 'Fixe les objectifs fondamentaux de l’action de l’État en matière de protection de l’environnement et de promotion du développement durable.',
      articlesPertinents: 'À compléter avec les articles précis tirés de votre cours ou du Bulletin Officiel.',
      explicationSimplifiee: 'Elle oriente l’ensemble des politiques publiques sectorielles (eau, énergie, déchets, urbanisme) autour de principes communs de durabilité.',
      sourceLabel: 'Département du Développement Durable',
      sourceUrl: 'https://www.environnement.gov.ma'
    },
    {
      id: 'loi-36-15',
      numero: 'Loi n° 36-15',
      titre: 'Loi relative à l’eau',
      theme: 'Eau',
      prioritaire: false,
      objet: 'Encadre la gestion intégrée, la préservation, la valorisation et la protection des ressources en eau et du domaine public hydraulique.',
      articlesPertinents: 'À compléter avec les articles précis sur la lutte contre la pollution des eaux et les autorisations de déversement.',
      explicationSimplifiee: 'Elle organise la gouvernance des bassins hydrauliques et vise à protéger la qualité ainsi que la disponibilité de l’eau face à la rareté hydrique.',
      sourceLabel: 'Secrétariat Général du Gouvernement (SGG)',
      sourceUrl: 'https://www.sgg.gov.ma'
    },
    {
      id: 'loi-13-03',
      numero: 'Loi n° 13-03',
      titre: 'Loi relative à la lutte contre la pollution de l’air',
      theme: 'Air',
      prioritaire: false,
      objet: 'Vise la prévention et la lutte contre les émissions de polluants atmosphériques susceptibles de nuire à la santé humaine et à l’environnement.',
      articlesPertinents: 'À compléter avec les articles précis sur les seuils d’émission, les contrôles et les sanctions.',
      explicationSimplifiee: 'Ce texte concerne les installations industrielles, les véhicules et toute activité produisant des fumées, poussières ou gaz polluants.',
      sourceLabel: 'Département du Développement Durable',
      sourceUrl: 'https://www.environnement.gov.ma'
    },
    {
      id: 'loi-81-12',
      numero: 'Loi n° 81-12',
      titre: 'Loi relative au littoral',
      theme: 'Littoral',
      prioritaire: false,
      objet: 'Détermine les principes de protection, de mise en valeur et de conservation durable des zones côtières et marines.',
      articlesPertinents: 'À compléter avec les articles précis relatifs aux rejets en mer, aux zones de protection et à la gestion côtière.',
      explicationSimplifiee: 'Particulièrement pertinente pour Rabat et sa façade atlantique, cette loi vise à prévenir la dégradation des plages et des écosystèmes côtiers.',
      sourceLabel: 'Secrétariat Général du Gouvernement (SGG)',
      sourceUrl: 'https://www.sgg.gov.ma'
    }
  ],

  responsabilites: [
    {
      titre: 'Producteurs et détenteurs de déchets',
      description: 'Toute personne physique ou morale qui produit ou détient des déchets doit veiller à leur stockage et à leur remise dans les filières autorisées.'
    },
    {
      titre: 'Collectivités territoriales',
      description: 'Dans le cadre de leurs compétences, les communes assurent l’organisation du service public de propreté et de gestion des déchets ménagers.'
    },
    {
      titre: 'Opérateurs économiques et chantiers',
      description: 'Les entreprises doivent prévenir les pollutions liées à leur activité (gravats, effluents, émissions, nuisances sonores) et traiter leurs déchets spécifiques.'
    },
    {
      titre: 'Remise en état et réparation',
      description: 'En cas d’atteinte avérée à un milieu naturel, la législation prévoit des mécanismes de cessation de la nuisance et de remise en état des lieux.'
    }
  ],

  sanctions: [
    {
      titre: 'Avertissement et mise en demeure',
      description: 'Avant certaines mesures coercitives, l’administration peut notifier au contrevenant l’obligation de cesser l’infraction et de régulariser la situation.'
    },
    {
      titre: 'Mesures administratives',
      description: 'Suspension temporaire d’activité, fermeture provisoire ou remise en état aux frais du responsable selon les cas prévus par la loi.'
    },
    {
      titre: 'Sanctions pécuniaires (amendes)',
      description: 'La loi n° 28-00 et les lois sectorielles prévoient des amendes proportionnées à la gravité de l’infraction (montants exacts à vérifier au Bulletin Officiel).'
    },
    {
      titre: 'Sanctions pénales',
      description: 'Pour les atteintes les plus graves ou la récidive, des poursuites pénales peuvent être engagées conformément aux textes en vigueur.'
    }
  ],

  autorites: [
    {
      pollution: 'Déchets & dépôts sauvages',
      organisme: 'Commune de Rabat — Services de propreté urbaine',
      mission: 'Organisation de la collecte des déchets ménagers, entretien des bacs et suivi de la propreté de la voie publique.'
    },
    {
      pollution: 'Pollution de l’eau & assainissement',
      organisme: 'REDAL & Agence du Bassin Hydraulique du Bouregreg et de la Chaouia',
      mission: 'Réseaux d’eau et d’assainissement urbains, prévention des rejets et protection des ressources hydrauliques.'
    },
    {
      pollution: 'Pollution de l’air & brûlage illégal',
      organisme: 'Département du Développement Durable — Police de l’environnement',
      mission: 'Contrôle des infractions environnementales, inspections et coordination de la lutte contre la pollution atmosphérique.'
    },
    {
      pollution: 'Pollution du littoral & berges',
      organisme: 'Commune de Rabat & Département du Développement Durable',
      mission: 'Préservation des plages, suivi des déchets côtiers et application de la protection du littoral.'
    },
    {
      pollution: 'Nuisances sonores',
      organisme: 'Autorités locales & Police administrative (Commune de Rabat)',
      mission: 'Constat des bruits excessifs, contrôle du respect des horaires de chantier et maintien de la tranquillité publique.'
    },
    {
      pollution: 'Espaces verts & autres dégradations',
      organisme: 'Commune de Rabat — Services des espaces verts et cadre de vie',
      mission: 'Entretien des parcs et jardins publics, remplacement du mobilier endommagé et préservation de la verdure urbaine.'
    }
  ]
};
