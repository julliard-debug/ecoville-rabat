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

/* Traductions anglaises et arabes du volet Droit de l'environnement
   (aucun numéro d'article ni barème de sanction non vérifié n'est ajouté) */
window.Ecoville.DROIT_DATA_I18N = {
  en: {
    rubriques: [
      { id: 'principes', label: 'Core principles', icon: 'compass' },
      { id: 'droits', label: 'Citizen rights', icon: 'shield-check' },
      { id: 'obligations', label: 'Obligations', icon: 'clipboard-check' },
      { id: 'reglementation', label: 'Moroccan laws', icon: 'book-open' },
      { id: 'responsabilites', label: 'Liability', icon: 'scale' },
      { id: 'sanctions', label: 'Sanctions', icon: 'gavel' },
      { id: 'autorites', label: 'Authorities & remedies', icon: 'building-2' }
    ],
    principes: [
      {
        titre: 'Prevention principle',
        description: 'Act upstream to prevent pollution and reduce waste generation rather than only repairing damage afterwards.'
      },
      {
        titre: 'Precautionary principle',
        description: 'Take proportionate measures when facing serious or irreversible environmental risk, even amid scientific uncertainty.'
      },
      {
        titre: 'Polluter-pays principle',
        description: 'The costs of preventing, reducing, and remediating pollution fall on the person or activity responsible for causing it.'
      },
      {
        titre: 'Participation and information',
        description: 'Involve citizens in protecting their living environment through access to environmental information and reporting tools.'
      },
      {
        titre: 'Sustainable development',
        description: 'Balance economic growth, social equity, and preservation of natural resources for future generations.'
      },
      {
        titre: 'Shared responsibility',
        description: 'The State, local authorities, businesses, and citizens each contribute at their level to protecting the environment.'
      }
    ],
    droits: [
      {
        titre: 'Right to a healthy environment',
        description: 'Preserving air, water, soil, and living-environment quality is a major public-interest objective.'
      },
      {
        titre: 'Right to environmental information',
        description: 'Citizens should have access to information about the state of their environment, waste collection rules, and reporting channels.'
      },
      {
        titre: 'Right to report environmental harm',
        description: 'Anyone witnessing illegal dumping, suspicious discharge, or nuisance may alert competent services and authorities.'
      },
      {
        titre: 'Awareness and education',
        description: 'Access to knowledge about eco-friendly habits encourages civic participation and lasting prevention.'
      }
    ],
    obligations: [
      {
        titre: 'Respect drop-off points and schedules',
        description: 'Dispose of household waste strictly in designated bins and avoid leaving garbage on public streets.'
      },
      {
        titre: 'Refrain from illegal dumping and burning',
        description: 'Abandoning waste or rubble and burning waste outdoors harm public health and natural ecosystems.'
      },
      {
        titre: 'Protect water resources',
        description: 'Avoid pouring oils, solvents, or chemical products into drains and aquatic environments.'
      },
      {
        titre: 'Support sorting and recovery',
        description: 'Where facilities exist, separate recyclable materials to ease the burden on landfills.'
      }
    ],
    textes: [
      {
        id: 'loi-28-00',
        numero: 'Law No. 28-00',
        titre: 'Law relating to waste management and disposal',
        theme: 'Waste',
        prioritaire: true,
        objet: 'Regulates waste harm prevention, reduction of waste generation, collection, transport, storage, treatment, and recovery.',
        articlesPertinents: 'To be completed with exact article numbers verified in the Official Gazette (general provisions, holder obligations, controlled landfills, and sanctions).',
        explicationSimplifiee: 'This is Morocco’s benchmark law on household, similar, industrial, medical, and hazardous waste. It prohibits illegal dumping and requires organized, controlled management.',
        sourceLabel: 'General Secretariat of the Government (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-11-03',
        numero: 'Law No. 11-03',
        titre: 'Law relating to environmental protection and enhancement',
        theme: 'General protection',
        prioritaire: true,
        objet: 'Sets general rules and foundational principles aimed at protecting the environment against all forms of pollution and degradation.',
        articlesPertinents: 'To be completed with exact article numbers verified in the Official Gazette (soil, water, and air protection, noise control, and liability regime).',
        explicationSimplifiee: 'This law provides the overarching framework for Moroccan environmental law, covering natural media and laying the foundation for prevention, oversight, and remediation.',
        sourceLabel: 'General Secretariat of the Government (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-99-12',
        numero: 'Framework Law No. 99-12',
        titre: 'National Charter for the Environment and Sustainable Development',
        theme: 'General framework',
        prioritaire: false,
        objet: 'Defines the core objectives of State action regarding environmental protection and sustainable development.',
        articlesPertinents: 'To be completed with exact articles from coursework or the Official Gazette.',
        explicationSimplifiee: 'It guides sector-specific public policies (water, energy, waste, urban planning) around shared sustainability principles.',
        sourceLabel: 'Department of Sustainable Development',
        sourceUrl: 'https://www.environnement.gov.ma'
      },
      {
        id: 'loi-36-15',
        numero: 'Law No. 36-15',
        titre: 'Water Law',
        theme: 'Water',
        prioritaire: false,
        objet: 'Governs integrated management, preservation, enhancement, and protection of water resources and the public hydraulic domain.',
        articlesPertinents: 'To be completed with exact articles on water pollution prevention and discharge permits.',
        explicationSimplifiee: 'It structures hydraulic basin governance and seeks to protect water quality and availability amid water scarcity.',
        sourceLabel: 'General Secretariat of the Government (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-13-03',
        numero: 'Law No. 13-03',
        titre: 'Law on combating air pollution',
        theme: 'Air',
        prioritaire: false,
        objet: 'Aims to prevent and combat atmospheric pollutant emissions likely to harm human health and the environment.',
        articlesPertinents: 'To be completed with exact articles on emission thresholds, inspections, and sanctions.',
        explicationSimplifiee: 'This text covers industrial facilities, vehicles, and any activity releasing smoke, dust, or polluting gases.',
        sourceLabel: 'Department of Sustainable Development',
        sourceUrl: 'https://www.environnement.gov.ma'
      },
      {
        id: 'loi-81-12',
        numero: 'Law No. 81-12',
        titre: 'Coastal Law',
        theme: 'Coastline',
        prioritaire: false,
        objet: 'Establishes principles for protecting, enhancing, and sustainably conserving coastal and marine areas.',
        articlesPertinents: 'To be completed with exact articles regarding marine discharges, protection zones, and coastal management.',
        explicationSimplifiee: 'Especially relevant to Rabat and its Atlantic shoreline, this law seeks to prevent degradation of beaches and coastal ecosystems.',
        sourceLabel: 'General Secretariat of the Government (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      }
    ],
    responsabilites: [
      {
        titre: 'Waste producers and holders',
        description: 'Any individual or organization producing or holding waste must store it properly and hand it over to authorized collection channels.'
      },
      {
        titre: 'Local authorities',
        description: 'Within their mandate, municipalities organize the public cleanliness service and household waste management.'
      },
      {
        titre: 'Businesses and construction sites',
        description: 'Operators must prevent pollution tied to their activities (rubble, effluents, emissions, noise) and treat specialized waste.'
      },
      {
        titre: 'Remediation and restoration',
        description: 'When natural environments are harmed, legislation provides mechanisms to stop the nuisance and restore the site.'
      }
    ],
    sanctions: [
      {
        titre: 'Warnings and formal notices',
        description: 'Prior to certain enforcement actions, authorities may notify an offender to stop the violation and regularize the situation.'
      },
      {
        titre: 'Administrative measures',
        description: 'Temporary suspension, provisional closure, or site remediation at the offender’s expense depending on the cases provided by law.'
      },
      {
        titre: 'Financial penalties (fines)',
        description: 'Law No. 28-00 and sectoral laws provide fines proportionate to the offense (exact amounts must be verified in the Official Gazette).'
      },
      {
        titre: 'Criminal sanctions',
        description: 'For the most serious violations or repeat offenses, criminal proceedings may be initiated under applicable legislation.'
      }
    ],
    autorites: [
      {
        pollution: 'Waste & illegal dumping',
        organisme: 'Municipality of Rabat — Urban Cleanliness Services',
        mission: 'Organizing household waste collection, maintaining bins, and monitoring street cleanliness.'
      },
      {
        pollution: 'Water pollution & sanitation',
        organisme: 'REDAL & Bouregreg and Chaouia Hydraulic Basin Agency',
        mission: 'Managing urban water and sewer networks, preventing discharges, and safeguarding water resources.'
      },
      {
        pollution: 'Air pollution & illegal burning',
        organisme: 'Department of Sustainable Development — Environmental Police',
        mission: 'Inspecting environmental infractions and coordinating air pollution control.'
      },
      {
        pollution: 'Coastal & riverbank pollution',
        organisme: 'Municipality of Rabat & Department of Sustainable Development',
        mission: 'Preserving beaches, monitoring coastal litter, and enforcing shoreline protection.'
      },
      {
        pollution: 'Noise nuisance',
        organisme: 'Local Authorities & Administrative Police (Municipality of Rabat)',
        mission: 'Documenting excessive noise, checking construction hours, and maintaining public peace.'
      },
      {
        pollution: 'Green spaces & other damage',
        organisme: 'Municipality of Rabat — Green Spaces & Living Environment Services',
        mission: 'Maintaining public parks and gardens, replacing damaged fixtures, and protecting urban greenery.'
      }
    ]
  },

  ar: {
    rubriques: [
      { id: 'principes', label: 'المبادئ العامة', icon: 'compass' },
      { id: 'droits', label: 'حقوق المواطنين', icon: 'shield-check' },
      { id: 'obligations', label: 'الالتزامات', icon: 'clipboard-check' },
      { id: 'reglementation', label: 'النصوص المغربية', icon: 'book-open' },
      { id: 'responsabilites', label: 'المسؤوليات', icon: 'scale' },
      { id: 'sanctions', label: 'العقوبات', icon: 'gavel' },
      { id: 'autorites', label: 'الجهات المختصة', icon: 'building-2' }
    ],
    principes: [
      {
        titre: 'مبدأ الوقاية',
        description: 'التدخل استباقياً لتفادي وقوع التلوث وتقليص إنتاج النفايات بدلاً من الاقتصار على إصلاح الأضرار لاحقاً.'
      },
      {
        titre: 'مبدأ الاحتراز',
        description: 'اعتماد تدابير متناسبة أمام أي خطر جدي أو غير قابل للإصلاح على البيئة، حتى في حالة عدم اليقين العلمي.'
      },
      {
        titre: 'مبدأ الملوّث المؤدّي',
        description: 'تتحمل الجهة أو الشخص المتسبب في التلوث تكاليف الوقاية منه وتقليصه وإصلاح آثاره.'
      },
      {
        titre: 'المشاركة والإخبار',
        description: 'إشراك المواطنين في حماية إطار عيشهم عبر الولوج إلى المعلومة البيئية وآليات التبليغ.'
      },
      {
        titre: 'التنمية المستدامة',
        description: 'التوفيق بين النمو الاقتصادي والعدالة الاجتماعية والحفاظ على الموارد الطبيعية لفائدة الأجيال القادمة.'
      },
      {
        titre: 'المسؤولية المشتركة',
        description: 'تساهم الدولة والجماعات الترابية والمقاولات والمواطنون كلٌّ من موقعه في حماية البيئة.'
      }
    ],
    droits: [
      {
        titre: 'الحق في بيئة سليمة',
        description: 'يُعدّ الحفاظ على جودة الهواء والماء والتربة وإطار العيش هدفاً أساسياً ذا منفعة عامة.'
      },
      {
        titre: 'الحق في المعلومة البيئية',
        description: 'ينبغي أن يتمكن المواطنون من الاطلاع على حالة بيئتهم وقواعد الجمع وسبل التبليغ.'
      },
      {
        titre: 'حق التبليغ عن الأضرار البيئية',
        description: 'لكل شخص عاين رمياً عشوائياً أو تصريفاً مشبوهاً أو إزعاجاً أن يُشعر المصالح والسلطات المختصة.'
      },
      {
        titre: 'التوعية والتربية البيئية',
        description: 'يساهم نشر المعرفة بالسلوكيات البيئية السليمة في تعزيز المشاركة المواطنة والوقاية المستدامة.'
      }
    ],
    obligations: [
      {
        titre: 'احترام أماكن ومواقيت الإيداع',
        description: 'وضع النفايات المنزلية حصرياً في الحاويات المخصصة وتجنب أي رمي في الفضاء العام.'
      },
      {
        titre: 'الامتناع عن الرمي العشوائي والحرق',
        description: 'يُلحق إهمال النفايات أو الأنقاض وحرقها في الهواء الطلق أضراراً بالصحة العامة والأوساط الطبيعية.'
      },
      {
        titre: 'الحفاظ على الموارد المائية',
        description: 'تجنب تصريف الزيوت أو المذيبات أو المواد الكيميائية داخل القنوات والأوساط المائية.'
      },
      {
        titre: 'دعم الفرز والتثمين',
        description: 'فصل المواد القابلة لإعادة التدوير قدر الإمكان وفق التجهيزات المتوفرة للتخفيف من ضغط المطامر.'
      }
    ],
    textes: [
      {
        id: 'loi-28-00',
        numero: 'القانون رقم 28-00',
        titre: 'قانون يتعلق بتدبير النفايات والتخلص منها',
        theme: 'النفايات',
        prioritaire: true,
        objet: 'يؤطر الوقاية من ضرر النفايات وتقليص إنتاجها وجمعها ونقلها وتخزينها ومعالجتها وتثمينها.',
        articlesPertinents: 'تُستكمل أرقام المواد الدقيقة بعد التحقق منها في الجريدة الرسمية (الأحكام العامة، التزامات الحائزين، المطامر المراقبة والعقوبات).',
        explicationSimplifiee: 'هو النص المرجعي بالمغرب في مجال النفايات المنزلية والمماثلة والصناعية والطبية والخطرة. يمنع المطارح العشوائية ويفرض تدبيراً منظماً ومراقباً.',
        sourceLabel: 'الأمانة العامة للحكومة (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-11-03',
        numero: 'القانون رقم 11-03',
        titre: 'قانون يتعلق بحماية واستصلاح البيئة',
        theme: 'الحماية العامة',
        prioritaire: true,
        objet: 'يحدد القواعد العامة والمبادئ الأساسية الرامية إلى حماية البيئة من جميع أشكال التلوث والتدهور.',
        articlesPertinents: 'تُستكمل أرقام المواد الدقيقة بعد التحقق منها في الجريدة الرسمية (حماية التربة والماء والهواء، مكافحة الضجيج ونظام المسؤولية).',
        explicationSimplifiee: 'يضع هذا القانون الإطار الشامل لقانون البيئة بالمغرب، ويشمل مختلف الأوساط الطبيعية وأسس الوقاية والمراقبة وإعادة التأهيل.',
        sourceLabel: 'الأمانة العامة للحكومة (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-99-12',
        numero: 'القانون-الإطار رقم 99-12',
        titre: 'الميثاق الوطني للبيئة والتنمية المستدامة',
        theme: 'الإطار العام',
        prioritaire: false,
        objet: 'يحدد الأهداف الأساسية لعمل الدولة في مجال حماية البيئة وتعزيز التنمية المستدامة.',
        articlesPertinents: 'تُستكمل المواد الدقيقة انطلاقاً من المقرر الدراسي أو الجريدة الرسمية.',
        explicationSimplifiee: 'يوجّه مجموع السياسات العمومية القطاعية (الماء، الطاقة، النفايات، التعمير) وفق مبادئ مشتركة للاستدامة.',
        sourceLabel: 'قطاع التنمية المستدامة',
        sourceUrl: 'https://www.environnement.gov.ma'
      },
      {
        id: 'loi-36-15',
        numero: 'القانون رقم 36-15',
        titre: 'قانون الماء',
        theme: 'الماء',
        prioritaire: false,
        objet: 'يؤطر التدبير المندمج للموارد المائية والملك العمومي المائي وحمايتها وتثمينها.',
        articlesPertinents: 'تُستكمل المواد الدقيقة الخاصة بمكافحة تلوث المياه ورخص التصريف.',
        explicationSimplifiee: 'ينظم حكامة الأحواض المائية ويهدف إلى حماية جودة المياه وتوافرها في مواجهة الندرة المائية.',
        sourceLabel: 'الأمانة العامة للحكومة (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      },
      {
        id: 'loi-13-03',
        numero: 'القانون رقم 13-03',
        titre: 'قانون يتعلق بمكافحة تلوث الهواء',
        theme: 'الهواء',
        prioritaire: false,
        objet: 'يهدف إلى الوقاية من انبعاثات الملوثات الجوية ومكافحتها حفاظاً على صحة الإنسان والبيئة.',
        articlesPertinents: 'تُستكمل المواد الدقيقة المتعلقة بعتبات الانبعاث والمراقبة والعقوبات.',
        explicationSimplifiee: 'يهم هذا النص المنشآت الصناعية والمركبات وكل نشاط ينتج أدخنة أو غباراً أو غازات ملوثة.',
        sourceLabel: 'قطاع التنمية المستدامة',
        sourceUrl: 'https://www.environnement.gov.ma'
      },
      {
        id: 'loi-81-12',
        numero: 'القانون رقم 81-12',
        titre: 'قانون الساحل',
        theme: 'الساحل',
        prioritaire: false,
        objet: 'يحدد مبادئ حماية المناطق الساحلية والبحرية وتثمينها والحفاظ عليها بشكل مستدام.',
        articlesPertinents: 'تُستكمل المواد الدقيقة الخاصة بالمقذوفات في البحر ومناطق الحماية والتدبير الساحلي.',
        explicationSimplifiee: 'يكتسي هذا النص أهمية خاصة بالنسبة للرباط وواجهتها الأطلسية لمنع تدهور الشواطئ والأنظمة البيئية الساحلية.',
        sourceLabel: 'الأمانة العامة للحكومة (SGG)',
        sourceUrl: 'https://www.sgg.gov.ma'
      }
    ],
    responsabilites: [
      {
        titre: 'منتجو وحائزو النفايات',
        description: 'يتعين على كل شخص ذاتي أو معنوي ينتج أو يحوز نفايات السهر على تخزينها وتسليمها للمسالك المرخصة.'
      },
      {
        titre: 'الجماعات الترابية',
        description: 'تضطلع الجماعات في حدود اختصاصاتها بتنظيم المرفق العمومي للنظافة وتدبير النفايات المنزلية.'
      },
      {
        titre: 'الفاعلون الاقتصاديون والأوراش',
        description: 'يجب على المقاولات الوقاية من التلوث المرتبط بنشاطها (الردوم، المقذوفات، الانبعاثات، الضجيج) ومعالجة نفاياتها الخاصة.'
      },
      {
        titre: 'إعادة التأهيل والإصلاح',
        description: 'في حالة ثبوت إضرار بوسط طبيعي، ينص التشريع على آليات لإيقاف الضرر وإعادة تأهيل الموقع.'
      }
    ],
    sanctions: [
      {
        titre: 'الإنذار والإعذار',
        description: 'قبل اتخاذ بعض التدابير الزجرية، يمكن للإدارة توجيه إعذار للمخالف قصد إيقاف المخالفة وتسوية الوضعية.'
      },
      {
        titre: 'التدابير الإدارية',
        description: 'تعليق مؤقت للنشاط أو إغلاق مؤقت أو إعادة تأهيل المكان على نفقة المسؤول حسب الحالات المقررة قانوناً.'
      },
      {
        titre: 'العقوبات المالية (الغرامات)',
        description: 'ينص القانون رقم 28-00 والقوانين القطاعية على غرامات متناسبة مع خطورة المخالفة (تُراجَع المبالغ الدقيقة في الجريدة الرسمية).'
      },
      {
        titre: 'العقوبات الجنائية',
        description: 'بالنسبة للمخالفات الأشد خطورة أو حالة العود، يمكن تحريك المتابعة الجنائية وفق النصوص الجاري بها العمل.'
      }
    ],
    autorites: [
      {
        pollution: 'النفايات والمطارح العشوائية',
        organisme: 'جماعة الرباط — مصالح النظافة الحضرية',
        mission: 'تنظيم جمع النفايات المنزلية وصيانة الحاويات وتتبع نظافة الفضاء العام.'
      },
      {
        pollution: 'تلوث المياه والتطهير السائل',
        organisme: 'ريدال ووكالة الحوض المائي لأبي رقراق والشاوية',
        mission: 'تدبير شبكات الماء والتطهير السائل والوقاية من المقذوفات وحماية الموارد المائية.'
      },
      {
        pollution: 'تلوث الهواء والحرق غير القانوني',
        organisme: 'قطاع التنمية المستدامة — شرطة البيئة',
        mission: 'مراقبة المخالفات البيئية والقيام بعمليات التفتيش وتنسيق مكافحة تلوث الهواء.'
      },
      {
        pollution: 'تلوث الساحل والضفاف',
        organisme: 'جماعة الرباط وقطاع التنمية المستدامة',
        mission: 'حماية الشواطئ وتتبع النفايات الساحلية وتطبيق مقتضيات حماية الساحل.'
      },
      {
        pollution: 'الإزعاج الصوتي',
        organisme: 'السلطات المحلية والشرطة الإدارية (جماعة الرباط)',
        mission: 'معاينة الضجيج المفرط ومراقبة مواقيت الأوراش والحفاظ على السكينة العامة.'
      },
      {
        pollution: 'المساحات الخضراء وتدهورات أخرى',
        organisme: 'جماعة الرباط — مصالح المساحات الخضراء وإطار العيش',
        mission: 'صيانة المنتزهات والحدائق العمومية واستبدال التجهيزات المتضررة والحفاظ على الغطاء النباتي الحضري.'
      }
    ]
  }
};
