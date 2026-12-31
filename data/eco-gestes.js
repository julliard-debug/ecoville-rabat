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

/* Traductions anglaises et arabes des 7 fiches Éco-gestes */
window.Ecoville.ECO_GESTES_I18N = {
  en: {
    'tri-selectif': {
      titre: 'Waste sorting',
      categorieLabel: 'Waste management',
      resume: 'Separating waste at the source is the first step toward sustainable management in Rabat. Simple sorting at home prevents mixing materials and supports recovery.',
      conseils: [
        'Use two separate bins at home: one for organic and residual waste, and one for dry recyclables (paper, cardboard, plastic, metal).',
        'Empty and drain bottles and cans briefly before disposal so you do not contaminate other recyclables.',
        'Flatten cardboard boxes to save space and keep collection points tidy.',
        'Never place batteries, light bulbs, or expired medicine in regular household bins.'
      ],
      leSaviezVous: 'A single greasy or wet package can make an entire batch of paper or cardboard unsuitable for recycling.',
      guideTri: [
        {
          titre: 'Plastics, cardboard & metals',
          couleur: '#E9A23B',
          description: 'Emptied plastic bottles, flattened cardboard, drink cartons, cans, and clean food tins.'
        },
        {
          titre: 'Glass',
          couleur: '#1B5E8A',
          description: 'Glass bottles and jars (without lids or broken dishware).'
        },
        {
          titre: 'Organic waste',
          couleur: '#145C43',
          description: 'Fruit and vegetable peelings, coffee grounds, and compostable food scraps.'
        },
        {
          titre: 'Special waste',
          couleur: '#54645E',
          description: 'Batteries, cooking oil, expired medicines, and small electronics to direct to dedicated channels.'
        }
      ]
    },
    'recyclage': {
      titre: 'Recycling',
      categorieLabel: 'Circular economy',
      resume: 'Recycling transforms sorted waste into new raw materials. It saves natural resources, conserves energy, and reduces landfill volumes.',
      conseils: [
        'Choose products packaged in easily recyclable materials (glass, uncoated cardboard, aluminum).',
        'Locate drop-off points or recovery channels near your neighborhood.',
        'Donate or repair clothes, furniture, and appliances before throwing them away.',
        'Reuse draft paper and notebooks in university and office settings.'
      ],
      leSaviezVous: 'Glass can be recycled endlessly without losing its strength or clarity.'
    },
    'reduction-dechets': {
      titre: 'Waste reduction',
      categorieLabel: 'Prevention',
      resume: 'The best waste is the waste we never produce. A few mindful shopping habits sharply cut single-use plastics.',
      conseils: [
        'Always bring a cloth bag or reusable basket when shopping.',
        'Carry a washable water bottle instead of buying several plastic bottles each day.',
        'Avoid disposable cutlery, straws, and cups during outings and campus events.',
        'Buy in bulk or larger formats to cut down on individual packaging.'
      ],
      leSaviezVous: 'Abandoned plastic bags and bottles are quickly blown by the wind into waterways and the Atlantic coast.'
    },
    'economie-eau': {
      titre: 'Water conservation',
      categorieLabel: 'Water resources',
      resume: 'With water stress affecting Morocco, saving every drop is both a civic and legal priority. Simple daily habits meaningfully lower consumption.',
      conseils: [
        'Turn off the tap while brushing teeth, shaving, or washing dishes by hand.',
        'Repair dripping taps and leaking toilets quickly, even small leaks.',
        'Water plants and gardens early in the morning or in the evening to reduce evaporation.',
        'Never pour oils, paints, or solvents down sinks or street drains.'
      ],
      leSaviezVous: 'A single steadily dripping tap can waste several hundred liters of water every month.'
    },
    'espaces-verts': {
      titre: 'Protecting green spaces',
      categorieLabel: 'Living environment',
      resume: 'Rabat’s parks, gardens, and tree-lined streets improve air quality, cool the city, and shelter urban biodiversity.',
      conseils: [
        'Use only the public bins provided in parks and gardens.',
        'Respect lawns, hedges, and young trees when walking or relaxing.',
        'Never burn garden or plastic waste outdoors: smoke pollutes both air and soil.',
        'Report damaged park furniture or broken sorting bins.'
      ],
      leSaviezVous: 'Urban trees help lower local temperatures noticeably during hot summer periods.'
    },
    'littoral': {
      titre: 'Coastal protection',
      categorieLabel: 'Beaches & Bouregreg',
      resume: 'The Atlantic coast and Bouregreg riverbanks are a treasured heritage of Rabat. Everyone can limit marine litter through simple habits.',
      conseils: [
        'Take all your waste (packaging, bottles, cigarette butts) back with you after visiting the beach or riverbank.',
        'Never throw cigarette butts in the sand: they take years to degrade and pollute the water.',
        'Pack reusable containers for outdoor picnics.',
        'Report large waste dumps or suspicious discharges along the coast via Ecoville Rabat.'
      ],
      leSaviezVous: 'A large share of marine debris starts as lightweight litter dropped on land and carried by wind and rain.'
    },
    'reduction-pollution': {
      titre: 'Reducing pollution',
      categorieLabel: 'Air & noise nuisance',
      resume: 'Protecting air quality and urban quiet directly improves public health across Rabat’s residential neighborhoods.',
      conseils: [
        'Walk, cycle, or use the tramway and public transit for short trips.',
        'Maintain vehicles regularly to reduce dark exhaust smoke and excessive emissions.',
        'Avoid prolonged noise disturbances (works, idling engines, loud music), especially during rest hours.',
        'Report illegal burning or persistent smoke affecting nearby residents.'
      ],
      leSaviezVous: 'Cutting down solo car trips reduces air pollution, urban noise, and traffic congestion at the same time.'
    }
  },
  ar: {
    'tri-selectif': {
      titre: 'الفرز الانتقائي',
      categorieLabel: 'تدبير النفايات',
      resume: 'فصل النفايات من المصدر هو الخطوة الأولى نحو تدبير مستدام بالرباط. يساعد الفرز البسيط في المنزل على تفادي اختلاط المواد وتسهيل تثمينها.',
      conseils: [
        'ضع سلتين منفصلتين بالمنزل: واحدة للنفايات العضوية والمتبقية، وأخرى للتغليف الجاف (الورق، الكرتون، البلاستيك، المعدن).',
        'أفرغ القنينات والعلب وصفّها سريعاً قبل رميها حتى لا تتسخ بقية المواد القابلة للتدوير.',
        'اطوِ علب الكرتون لتقليص حجمها والحفاظ على نظافة نقط الجمع.',
        'لا تضع البطاريات أو المصابيح أو الأدوية منتهية الصلاحية في الحاويات المنزلية العادية.'
      ],
      leSaviezVous: 'قد يتسبب تغليف واحد متسخ أو مبلل في إفساد كمية كاملة من الورق أو الكرتون وجعلها غير صالحة لإعادة التدوير.',
      guideTri: [
        {
          titre: 'البلاستيك والكرتون والمعادن',
          couleur: '#E9A23B',
          description: 'قنينات بلاستيكية مفرغة، كرتون مطوي، علب المشروبات وعلب الحفظ المعدنية النظيفة.'
        },
        {
          titre: 'الزجاج',
          couleur: '#1B5E8A',
          description: 'القنينات والأواني الزجاجية (دون أغطية أو أوانٍ مكسورة).'
        },
        {
          titre: 'النفايات العضوية',
          couleur: '#145C43',
          description: 'قشور الفواكه والخضر وتفل القهوة وبقايا الطعام القابلة للتسميد.'
        },
        {
          titre: 'النفايات الخاصة',
          couleur: '#54645E',
          description: 'البطاريات وزيوت القلي والأدوية المنتهية الصلاحية والأجهزة الإلكترونية الصغيرة لتوجيهها نحو المسالك الملائمة.'
        }
      ]
    },
    'recyclage': {
      titre: 'إعادة التدوير',
      categorieLabel: 'الاقتصاد الدائري',
      resume: 'تعني إعادة التدوير تحويل النفايات المفروزة إلى مواد أولية جديدة، مما يوفر الموارد الطبيعية والطاقة ويقلل حجم المطامر.',
      conseils: [
        'اختر المنتجات المعلّبة في مواد سهلة التدوير (الزجاج، الكرتون غير المغلف بالبلاستيك، الألمنيوم).',
        'تعرّف على نقط الجمع الطوعي أو مسالك التثمين القريبة من حيك.',
        'تبرع بالملابس والأثاث والأجهزة أو أصلحها قبل التفكير في التخلص منها.',
        'شجّع إعادة استعمال أوراق المسودة والدفاتر في الوسط الجامعي.'
      ],
      leSaviezVous: 'الزجاج مادة قابلة لإعادة التدوير إلى ما لا نهاية دون أن تفقد متانتها أو شفافيتها.'
    },
    'reduction-dechets': {
      titre: 'تقليص النفايات',
      categorieLabel: 'الوقاية',
      resume: 'أفضل نفاية هي تلك التي لا ننتجها أصلاً. تساعد بعض عادات التسوق المسؤولة على تقليص البلاستيك ذي الاستعمال الوحيد بشكل كبير.',
      conseils: [
        'اصطحب دائماً كيساً من القماش أو سلة قابلة لإعادة الاستعمال أثناء التسوق.',
        'استعمل قنينة ماء قابلة للغسل بدلاً من شراء عدة قنينات بلاستيكية يومياً.',
        'قلّل من الأدوات والمصاصات والأكواب البلاستيكية خلال الخرجات والأنشطة الجامعية.',
        'اشترِ المنتجات السائبة أو ذات الأحجام العائلية لتفادي التغليف الفردي المفرط.'
      ],
      leSaviezVous: 'تنتقل الأكياس والقنينات البلاستيكية المهملة في المدينة بسرعة بفعل الرياح نحو المجاري المائية والساحل الأطلسي.'
    },
    'economie-eau': {
      titre: 'ترشيد استهلاك الماء',
      categorieLabel: 'الموارد المائية',
      resume: 'في ظل الإجهاد المائي بالمغرب، يصبح الحفاظ على كل قطرة ماء أولوية مواطنة وقانونية. تتيح سلوكيات بسيطة خفض الاستهلاك بشكل واضح.',
      conseils: [
        'أغلق الصنبور أثناء تنظيف الأسنان أو الحلاقة أو غسل الأواني يدوياً.',
        'أصلح الصنابير وأجهزة الطرد التي تتسرب منها المياه فوراً حتى وإن كان التسرب خفيفاً.',
        'اسقِ النباتات والحدائق في الصباح الباكر أو المساء لتقليل التبخر.',
        'لا تصبّ الزيوت أو الصباغات أو المذيبات في المغاسل أو قنوات الصرف.'
      ],
      leSaviezVous: 'قد يتسبب صنبور واحد يقطر باستمرار في ضياع مئات اللترات من الماء كل شهر.'
    },
    'espaces-verts': {
      titre: 'حماية المساحات الخضراء',
      categorieLabel: 'إطار العيش',
      resume: 'تساهم منتزهات وحدائق وأشجار الرباط في تحسين جودة الهواء وتلطيف حرارة المدينة والحفاظ على التنوع البيولوجي الحضري.',
      conseils: [
        'استعمل حصرياً السلال الموضوعة في الحدائق والفضاءات العمومية.',
        'احترم المروج والأسوار النباتية والأغراس الفتية أثناء تجولك.',
        'لا تحرق أبداً النفايات النباتية أو البلاستيكية في الهواء الطلق لأن دخانها يلوث الهواء والتربة.',
        'بلّغ عن أي تخريب يطال التجهيزات الحضرية أو حاويات الفرز في المنتزهات.'
      ],
      leSaviezVous: 'تساعد الأشجار الحضرية على خفض درجة الحرارة محلياً خلال فترات الحر الصيفية.'
    },
    'littoral': {
      titre: 'حماية الساحل',
      categorieLabel: 'الشواطئ وأبي رقراق',
      resume: 'يُعد الساحل الأطلسي وضفاف أبي رقراق تراثاً ثميناً لمدينة الرباط. يمكن للجميع الحد من النفايات البحرية عبر سلوكيات بسيطة.',
      conseils: [
        'خذ معك جميع نفاياتك (الأغلفة، القنينات، أعقاب السجائر) بعد كل زيارة للشاطئ أو ضفة النهر.',
        'لا ترمِ أعقاب السجائر في الرمل لأنها تستغرق سنوات للتحلل وتلوث المياه.',
        'اعتمد أواني قابلة لإعادة الاستعمال خلال النزهات في الهواء الطلق.',
        'بلّغ عن أي تراكم كبير للنفايات أو تصريف مشبوه على الساحل عبر منصة إيكوفيل الرباط.'
      ],
      leSaviezVous: 'يصدر جزء كبير من النفايات البحرية عن نفايات خفيفة أُهملت على اليابسة ثم حملتها الرياح والأمطار.'
    },
    'reduction-pollution': {
      titre: 'تقليص التلوث',
      categorieLabel: 'الهواء والإزعاج الصوتي',
      resume: 'الحفاظ على جودة الهواء والهدوء الصوتي يحسّن مباشرةً الصحة العامة في الأحياء السكنية بالرباط.',
      conseils: [
        'فضّل المشي أو الدراجة أو الترامواي ووسائل النقل العمومي للمسافات القصيرة.',
        'داوم على صيانة المركبات للحد من الدخان الأسود والانبعاثات المفرطة.',
        'تجنب مصادر الضجيج المطوّل (الأشغال، ترك المحركات تعمل دون حاجة، الموسيقى العالية) خصوصاً في ساعات الراحة.',
        'بلّغ عن الحرق العشوائي أو الأدخنة المتواصلة التي تؤثر على الساكنة المجاورة.'
      ],
      leSaviezVous: 'يؤدي تقليص التنقلات الفردية بالسيارة في آنٍ واحد إلى خفض تلوث الهواء والضجيج الحضري والازدحام.'
    }
  }
};
