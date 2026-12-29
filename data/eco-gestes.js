/* ==========================================================================
   Ecoville Rabat — Données pédagogiques : Éco-gestes (7 thématiques)
   Contenu structuré pour faciliter l'explication en soutenance et l'ajout
   ultérieur de nouvelles fiches sans modifier le HTML.
   ========================================================================== */

window.Ecoville = window.Ecoville || {};

window.Ecoville.ECO_GESTES = [
  {
    id: 'tri-selectif',
    titre: 'Tri sélectif',
    categorieLabel: 'Gestion des déchets',
    icon: 'trash-2',
    tone: 'green',
    image: 'assets/images/image_tri_selectif.avif',
    resume: 'Séparer les déchets à la source est la première étape d’une gestion durable à Rabat. Un tri simple à la maison évite le mélange des matières et facilite leur valorisation.',
    conseils: [
      'Installez deux poubelles distinctes à domicile : une pour les déchets organiques et résiduels, une pour les emballages secs (papier, carton, plastique, métal).',
      'Videz et égouttez rapidement les bouteilles et boîtes avant de les déposer afin de ne pas souiller le reste des matières recyclables.',
      'Pliez les cartons pour réduire leur volume et garder les points de collecte propres.',
      'Ne déposez jamais de piles, ampoules ou médicaments dans les bacs ménagers classiques.'
    ],
    leSaviezVous: 'Un emballage gras ou humide peut rendre impropre au recyclage tout un lot de papier ou de carton.',
    guideTri: [
      {
        titre: 'Plastiques, cartons & métaux',
        couleur: '#E9A23B',
        description: 'Bouteilles plastiques vidées, cartons pliés, briques alimentaires, canettes et boîtes de conserve propres.'
      },
      {
        titre: 'Verre',
        couleur: '#1B5E8A',
        description: 'Bouteilles, pots et bocaux en verre (sans couvercle ni vaisselle cassée).'
      },
      {
        titre: 'Déchets organiques',
        couleur: '#145C43',
        description: 'Épluchures de fruits et légumes, marc de café, restes alimentaires compostables.'
      },
      {
        titre: 'Déchets spéciaux',
        couleur: '#54645E',
        description: 'Piles, batteries, huiles de friture, médicaments périmés et petits appareils électroniques à orienter vers les filières adaptées.'
      }
    ]
  },
  {
    id: 'recyclage',
    titre: 'Recyclage',
    categorieLabel: 'Économie circulaire',
    icon: 'recycle',
    tone: 'green',
    image: 'assets/images/recyclage.avif',
    resume: 'Recycler consiste à transformer un déchet trié en nouvelle matière première. Cela économise des ressources naturelles, de l’énergie et réduit les volumes enfouis.',
    conseils: [
      'Privilégiez les produits emballés dans des matériaux facilement recyclables (verre, carton non plastifié, aluminium).',
      'Identifiez les points de collecte volontaire ou les filières de valorisation près de votre quartier.',
      'Donnez ou réparez les vêtements, meubles et équipements électriques avant de les jeter.',
      'Encouragez la réutilisation des feuilles de brouillon et des cahiers en milieu étudiant.'
    ],
    leSaviezVous: 'Le verre est un matériau qui se recycle à l’infini sans perdre ses qualités de solidité ni de transparence.'
  },
  {
    id: 'reduction-dechets',
    titre: 'Réduction des déchets',
    categorieLabel: 'Prévention',
    icon: 'package-minus',
    tone: 'blue',
    image: 'assets/images/Re%CC%81duction_des_de%CC%81chets_plastiques.jpg',
    resume: 'Le meilleur déchet est celui qu’on ne produit pas. Adopter quelques habitudes d’achat responsables diminue fortement les plastiques à usage unique.',
    conseils: [
      'Emportez systématiquement un sac en tissu ou un panier réutilisable lors de vos courses.',
      'Utilisez une gourde lavable plutôt que d’acheter plusieurs bouteilles plastiques par jour.',
      'Limitez les couverts, pailles et gobelets jetables lors des sorties et événements universitaires.',
      'Achetez en vrac ou en formats familiaux pour éviter le suremballage individuel.'
    ],
    leSaviezVous: 'Les sacs et bouteilles plastiques abandonnés en ville sont rapidement transportés par le vent jusqu’aux cours d’eau et au littoral atlantique.'
  },
  {
    id: 'economie-eau',
    titre: 'Économie d’eau',
    categorieLabel: 'Ressources hydriques',
    icon: 'droplets',
    tone: 'blue',
    image: 'assets/images/economie-eau-robinet-salle-bain-maison.webp',
    resume: 'Face au stress hydrique au Maroc, préserver chaque goutte d’eau est une priorité citoyenne et juridique. Des gestes simples permettent de réduire nettement la consommation.',
    conseils: [
      'Fermez le robinet pendant le brossage des dents, le rasage ou le lavage manuel de la vaisselle.',
      'Réparez rapidement les chasses d’eau et robinets qui gouttent, même faiblement.',
      'Arrosez les plantes et jardins tôt le matin ou en soirée pour limiter l’évaporation.',
      'Ne versez jamais d’huiles, de peintures ou de solvants dans les éviers ou regards d’évacuation.'
    ],
    leSaviezVous: 'Un simple robinet qui goutte en continu peut représenter plusieurs centaines de litres d’eau perdus chaque mois.'
  },
  {
    id: 'espaces-verts',
    titre: 'Protection des espaces verts',
    categorieLabel: 'Cadre de vie',
    icon: 'trees',
    tone: 'green',
    image: 'assets/images/espace_vert.jpg',
    resume: 'Les parcs, jardins et alignements d’arbres de Rabat améliorent la qualité de l’air, rafraîchissent la ville et préservent la biodiversité urbaine.',
    conseils: [
      'Utilisez exclusivement les corbeilles mises à disposition dans les jardins et espaces publics.',
      'Respectez les pelouses, haies et jeunes plantations lors de vos déplacements.',
      'Ne brûlez jamais de déchets végétaux ou plastiques à l’air libre : la fumée dégrade l’air et les sols.',
      'Signalez les dégradations de mobilier urbain ou de bacs de tri dans les parcs.'
    ],
    leSaviezVous: 'Les arbres urbains contribuent à abaisser localement la température lors des périodes de forte chaleur estivale.'
  },
  {
    id: 'littoral',
    titre: 'Protection du littoral',
    categorieLabel: 'Plages & Bouregreg',
    icon: 'waves',
    tone: 'blue',
    image: 'assets/images/pollution_littoral.jpg',
    resume: 'La côte atlantique et les berges du Bouregreg sont un patrimoine précieux de Rabat. Chacun peut limiter les déchets marins par des réflexes simples.',
    conseils: [
      'Repartez avec tous vos déchets (emballages, bouteilles, mégots) après chaque visite à la plage ou au bord du fleuve.',
      'Ne jetez jamais de mégots dans le sable : ils mettent des années à se dégrader et polluent les eaux.',
      'Privilégiez des contenants réutilisables lors des pique-niques en plein air.',
      'Signalez tout dépôt massif ou rejet suspect constaté sur la côte via le formulaire Ecoville Rabat.'
    ],
    leSaviezVous: 'Une grande partie des déchets retrouvés en mer provient de déchets légers abandonnés à terre puis emportés par le vent et les pluies.'
  },
  {
    id: 'reduction-pollution',
    titre: 'Réduction de la pollution',
    categorieLabel: 'Air & nuisances sonores',
    icon: 'wind',
    tone: 'green',
    image: 'assets/images/Avenue-Mohamed-V-Rabat.jpg',
    resume: 'Préserver la qualité de l’air et la tranquillité sonore améliore directement la santé publique dans les quartiers résidentiels de Rabat.',
    conseils: [
      'Privilégiez la marche, le vélo ou le tramway et les transports en commun pour les trajets courts.',
      'Entretenez régulièrement les véhicules afin de limiter les fumées noires et émissions excessives.',
      'Évitez les nuisances sonores prolongées (travaux, moteurs à l’arrêt, musique forte) surtout aux heures de repos.',
      'Signalez les brûlages sauvages ou fumées persistantes qui affectent le voisinage.'
    ],
    leSaviezVous: 'Limiter les trajets individuels motorisés réduit simultanément la pollution de l’air, le bruit urbain et la congestion.'
  }
];
