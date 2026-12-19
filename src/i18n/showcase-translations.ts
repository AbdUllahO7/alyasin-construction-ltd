import type { Locale } from "@/i18n/dictionaries";

type ExtraLocale = Exclude<Locale, "en">;

export interface BeforeAfterTranslation {
  title: string;
  category: string;
  beforeLabel: string;
  afterLabel: string;
  summary: string;
}

export interface ProjectTranslation {
  title: string;
  scope: string;
  description: string;
}

export interface TestimonialTranslation {
  project: string;
  quote: string;
}

export interface VideoTranslation {
  title: string;
  description: string;
}

export const BEFORE_AFTER_I18N: Record<
  ExtraLocale,
  Record<string, BeforeAfterTranslation>
> = {
  de: {
    "ba-media-wall": {
      title: "Maßgefertigte Kamin-Medienwand",
      category: "Innenarchitektur",
      beforeLabel: "Holzständerwerk",
      afterLabel: "Verputztes Architekturergebnis",
      summary:
        "Maßgefertigte Holzunterkonstruktion mit verdeckter Kabelführung, Nischen und Elektrokamin-Ausschnitt – spiegelglatt verputzt.",
    },
    "ba-bathroom": {
      title: "Modernes Feinsteinzeug-Bad",
      category: "Badsanierung",
      beforeLabel: "Altzustand",
      afterLabel: "Großformat-Feinsteinzeug",
      summary:
        "Kompletter Rückbau bis auf das Mauerwerk, Flüssigabdichtung, Unterputz-Spülkasten und laserverlegtes Feinsteinzeug.",
    },
    "ba-extension": {
      title: "Vom RSJ-Stahlträger zum fertigen Anbau",
      category: "Hausanbau",
      beforeLabel: "Stahlträger & Baustützen",
      afterLabel: "Fertiger Anbau & Dach",
      summary:
        "Entfernung einer tragenden Wand mit geprüftem RSJ-Stahlträger, ausgebaut zu einem wetterfesten Anbau mit Anthrazit-Verglasung.",
    },
    "ba-patio": {
      title: "Vom Erdaushub zur Feinsteinzeug-Terrasse",
      category: "Landschaftsbau",
      beforeLabel: "Aushub & Unterbau",
      afterLabel: "Fertige Terrasse",
      summary:
        "Tiefer Erdaushub, verdichtete Tragschicht und Verlegung im vollen Mörtelbett mit präzisen Fugen.",
    },
  },
  fr: {
    "ba-media-wall": {
      title: "Mur Média avec Cheminée Encastrée",
      category: "Architecture d'Intérieur",
      beforeLabel: "Ossature Bois",
      afterLabel: "Finition Plâtre Lisse",
      summary:
        "Ossature bois sur mesure avec passage de câbles dissimulé, niches éclairées et foyer linéaire, enduite façon miroir.",
    },
    "ba-bathroom": {
      title: "Salle de Bain Contemporaine en Grès Cérame",
      category: "Rénovation Salle de Bain",
      beforeLabel: "État Initial",
      afterLabel: "Porcelaine Grand Format",
      summary:
        "Dépose totale jusqu'à la brique, étanchéité complète, bâti-support encastré et pose au laser.",
    },
    "ba-extension": {
      title: "Ouverture Acier RSJ vers Extension de Luxe",
      category: "Extension de Maison",
      beforeLabel: "Poutre RSJ & Étais",
      afterLabel: "Extension & Toiture Finies",
      summary:
        "Suppression d'un mur porteur sur poutre acier RSJ, transformée en extension contemporaine à vitrages anthracite.",
    },
    "ba-patio": {
      title: "Du Terrassement à la Terrasse Contemporaine",
      category: "Aménagement Paysager",
      beforeLabel: "Tranchée & Fond de Forme",
      afterLabel: "Terrasse Finie",
      summary:
        "Excavation profonde, sous-base compactée et pose sur lit de mortier avec joints alignés au laser.",
    },
  },
  ar: {
    "ba-media-wall": {
      title: "جدار تلفاز ومدفأة مدمجة مخصصة",
      category: "التصميم الداخلي",
      beforeLabel: "الهيكل الخشبي",
      afterLabel: "التشطيب باللياسة الناعمة",
      summary:
        "هيكل خشبي مصمم بدقة مع تمديدات مخفية وأرفف عرض وتجويف مدفأة خطية، مشطب بلياسة ناعمة كالزجاج.",
    },
    "ba-bathroom": {
      title: "تجديد حمام عصري بالبورسلين",
      category: "تجديد الحمامات",
      beforeLabel: "الحمام القديم",
      afterLabel: "بورسلين كبير المقاس",
      summary:
        "إزالة كاملة حتى الطوب، عزل مائي متكامل، خزانات مخفية، وتركيب بلاط بورسلين رمادي مقصوص بالليزر.",
    },
    "ba-extension": {
      title: "من تركيب جسر RSJ إلى توسعة فاخرة",
      category: "توسعة منزل",
      beforeLabel: "جسر حديدي ودعامات",
      afterLabel: "توسعة وسقف مكتملان",
      summary:
        "إزالة جدار حامل ودعمه بجسر فولاذي RSJ وتحويله إلى توسعة معمارية حديثة بنوافذ أنثراسايت.",
    },
    "ba-patio": {
      title: "من الحفر والتأسيس إلى تراس بورسلين",
      category: "تنسيق الحدائق",
      beforeLabel: "الحفر والقاعدة",
      afterLabel: "تراس بورسلين مكتمل",
      summary:
        "حفر عميق وقاعدة مدكوكة وتركيب بلاط على مونة كاملة بفواصل موزونة بالليزر.",
    },
  },
};

export const PROJECTS_I18N: Record<
  ExtraLocale,
  Record<string, ProjectTranslation>
> = {
  de: {
    "proj-cheshire-extension": {
      title: "Moderner Front- & Seitenanbau in Cheshire",
      scope: "Zweischaliges Mauerwerk • Anthrazit-Verglasung • Walmdach",
      description:
        "Schlüsselfertiger Anbau mit kerngedämmtem Mauerwerk, RSJ-Stahlträgern, Anthrazit-Fenstern und passender Dacheindeckung.",
    },
    "proj-altrincham-lantern": {
      title: "Dachoberlicht & Medienwand in Altrincham",
      scope: "Dachoberlicht • Maß-Medienwand • Feinputz",
      description:
        "Offener Wohnbereich mit thermisch getrenntem Dachoberlicht, PIR-Warmdach und verputzter Kamin-Medienwand.",
    },
    "proj-didsbury-gable": {
      title: "Giebelverglasung & Flachdach-Suite in Didsbury",
      scope: "Architekturverglasung • Warm-Flachdach • Stahlfirst",
      description:
        "Markante Dreiecks-Giebelverglasung auf einem Stahlfirstträger und hochwertig abgedichtetem Flachdach.",
    },
    "proj-manchester-commercial": {
      title: "Gewerbeausbau & Trennwände in Manchester",
      scope: "MF-Decken • Metallständerwände • Kernsanierung",
      description:
        "Vollständiger Gewerberückbau mit akustischen Metallständerwänden und abgehängten Systemdecken.",
    },
    "proj-stockport-roofing": {
      title: "Komplettdach & Bleiarbeiten in Stockport",
      scope: "Unterspannbahn • Dachlattung • Bleianschlüsse",
      description:
        "Umfassende Dachsanierung mit atmungsaktiver Bahn, Lattung, Code-4-Bleianschlüssen und Anthrazit-Putz.",
    },
    "proj-didsbury-bathroom": {
      title: "Luxus-Feinsteinzeug-Bad in Didsbury",
      scope: "Abdichtung • Großformat-Fliesen • Unterputztechnik",
      description:
        "Wellness-Bad mit wasserdichten Bauplatten, Unterputz-Spülkasten, Chromarmaturen und grauem Feinsteinzeug.",
    },
  },
  fr: {
    "proj-cheshire-extension": {
      title: "Extension Contemporaine dans le Cheshire",
      scope: "Maçonnerie Isolée • Vitrages Anthracite • Toiture Tuiles",
      description:
        "Extension clé en main avec murs double paroi isolés, poutres RSJ, menuiseries anthracite et toiture assortie.",
    },
    "proj-altrincham-lantern": {
      title: "Verrière de Toit & Mur Média à Altrincham",
      scope: "Verrière • Mur Média Sur Mesure • Enduit Lisse",
      description:
        "Séjour ouvert baigné de lumière combinant verrière isolée, isolation PIR et mur média avec cheminée.",
    },
    "proj-didsbury-gable": {
      title: "Pignon Vitré & Toit Plat à Didsbury",
      scope: "Vitrage Architectural • Toit Plat Chaud • Faîtage Acier",
      description:
        "Vitrage triangulaire spectaculaire ancré sur poutre acier et toiture plate haute performance.",
    },
    "proj-manchester-commercial": {
      title: "Agencement Commercial à Manchester Centre",
      scope: "Plafonds MF • Cloisons Acier • Curage Complet",
      description:
        "Curage commercial complet et pose rapide de cloisons acoustiques métalliques et plafonds suspendus.",
    },
    "proj-stockport-roofing": {
      title: "Réfection de Toiture & Zinguerie à Stockport",
      scope: "Écran Respirant • Liteaux • Zinguerie Plomb",
      description:
        "Rénovation complète de toiture avec écran sous-toiture, abergements en plomb Code 4 et ravalement.",
    },
    "proj-didsbury-bathroom": {
      title: "Salle de Bain Porcelaine de Luxe à Didsbury",
      scope: "Étanchéité • Dalles Porcelaine • Plomberie Encastrée",
      description:
        "Salle de bain spa avec panneaux hydrofuges, bâti-support encastré et grès cérame gris grand format.",
    },
  },
  ar: {
    "proj-cheshire-extension": {
      title: "توسعة أمامية وجانبية حديثة في تشيشير",
      scope: "بناء معزول • زجاج أنثراسايت • سقف قرميد",
      description:
        "توسعة معمارية بنظام تسليم المفتاح مع جدران مزدوجة معزولة وجسور حديدية RSJ ونوافذ أنثراسايت.",
    },
    "proj-altrincham-lantern": {
      title: "منور سقف وجدار ميديا في ألترينشام",
      scope: "منور زجاجي • جدار ميديا مخصص • لياسة ناعمة",
      description:
        "تحويل مساحة معيشة مفتوحة تجمع بين منور السقف المعزول حرارياً وجدار ميديا بمدفأة مدمجة.",
    },
    "proj-didsbury-gable": {
      title: "واجهة زجاجية مثلثة وسقف مسطح في ديدسبوري",
      scope: "زجاج معماري • سقف مسطح دافئ • جسر فولاذي",
      description:
        "واجهة زجاجية معمارية بارزة مثبتة على جسر فولاذي علوي وسقف مسطح عالي العزل.",
    },
    "proj-manchester-commercial": {
      title: "تجهيز تجاري وقواطع معدنية في وسط مانشستر",
      scope: "أسقف معلقة MF • قواطع معدنية • تجريد كامل",
      description:
        "تجريد تجاري شامل وتركيب سريع لقواطع معدنية عازلة للصوت وأسقف معلقة للمكاتب والمتاجر.",
    },
    "proj-stockport-roofing": {
      title: "ترميم سقف كامل وأعمال رصاص في ستوكبورت",
      scope: "غشاء تنفسي • عوارض خشبية • عزل رصاص",
      description:
        "تجديد كامل لسقف مائل مع غشاء تنفسي وعوارض معالجة وعزل رصاص Code 4 وتشطيب واجهة.",
    },
    "proj-didsbury-bathroom": {
      title: "حمام بورسلين فاخر في ديدسبوري",
      scope: "عزل مائي • ألواح بورسلين • سباكة مخفية",
      description:
        "حمام بمستوى السبا مع ألواح مقاومة للرطوبة وخزانات مخفية وبلاط بورسلين رمادي كبير المقاس.",
    },
  },
};

export const TESTIMONIALS_I18N: Record<
  ExtraLocale,
  Record<string, TestimonialTranslation>
> = {
  de: {
    "Tariq Mahmood": {
      project: "Eingeschossiger Anbau & Dachoberlicht",
      quote:
        "Alyasin Construction hat unser dunkles Haus aus den 1930ern in einen lichtdurchfluteten Wohnraum verwandelt. Stahlbau, Oberlicht und Putz waren makellos.",
    },
    "Sarah & James Thornton": {
      project: "Komplettsanierung & Medienwand",
      quote:
        "Vom Rückbau bis zur maßgefertigten Kamin-Medienwand und dem Feinsteinzeug-Bad – die Präzision steht Top-Studios in nichts nach.",
    },
    "Dr. Imran Patel": {
      project: "Dachsanierung & Außenputz",
      quote:
        "Unser Dach wurde bis auf die Sparren erneuert, mit Unterspannbahn, Lattung, Bleianschlüssen und frischem Außenputz. Tadellose Kommunikation.",
    },
    "Claire Henderson": {
      project: "Büro- & Ladenausbau",
      quote:
        "Alyasin hat unsere Metallständerwände, Akustikdecken und Beleuchtung vor Termin fertiggestellt. Zuverlässig und absolut professionell.",
    },
  },
  fr: {
    "Tariq Mahmood": {
      project: "Extension Plain-Pied & Verrière de Toit",
      quote:
        "Alyasin Construction a transformé notre maison des années 30 en un espace architectural ouvert. Poutres acier, verrière et plâtrerie impeccables.",
    },
    "Sarah & James Thornton": {
      project: "Rénovation Complète & Mur Média",
      quote:
        "Du curage complet jusqu'à notre mur média avec cheminée et salle de bain en porcelaine, le souci du détail rivalise avec les meilleurs studios.",
    },
    "Dr. Imran Patel": {
      project: "Réfection de Toiture & Ravalement",
      quote:
        "Toiture refaite à neuf avec écran respirant, liteaux, plomb et enduit extérieur. Communication fluide du premier au dernier jour.",
    },
    "Claire Henderson": {
      project: "Agencement de Bureaux & Commerce",
      quote:
        "Alyasin a livré nos cloisons acoustiques, faux plafonds et éclairages avant l'ouverture. Équipe fiable, assurée et fière de son travail.",
    },
  },
  ar: {
    "Tariq Mahmood": {
      project: "توسعة خلفية ومنور سقف زجاجي",
      quote:
        "حوّلت شركة الياسين منزلنا القديم إلى مساحة معمارية مفتوحة ومشرقة. تركيب الجسور الحديدية والمنور واللياسة كان متقناً والتسليم في الموعد.",
    },
    "Sarah & James Thornton": {
      project: "تجديد منزل بالكامل وجدار ميديا",
      quote:
        "من التجريد الكامل حتى جدار المدفأة المخصص وحمام البورسلين، مستوى الدقة والتشطيب يضاهي أرقى شركات التصميم في لندن.",
    },
    "Dr. Imran Patel": {
      project: "ترميم سقف كامل وتلبيس واجهة",
      quote:
        "تم تجديد السقف بالكامل بالعوازل والأخشاب والرصاص مع تشطيب الواجهة الخارجية. تواصل احترافي وشفاف من اليوم الأول.",
    },
    "Claire Henderson": {
      project: "تجهيز مكتب ومعرض تجاري",
      quote:
        "أنجزت شركة الياسين القواطع الصوتية والأسقف المعلقة والإضاءة قبل موعد الافتتاح. التزام تام وجودة عالية.",
    },
  },
};

export const VIDEOS_I18N: Record<
  ExtraLocale,
  Record<string, VideoTranslation>
> = {
  de: {
    "vid-01": { title: "Komplette Steildach-Sanierung", description: "Einblick in Abdeckung, Sparrenprüfung und Abdichtung." },
    "vid-02": { title: "Dachkehle & Sparren-Inspektion", description: "Detailprüfung von Kehlsparren und Mauerwerk." },
    "vid-03": { title: "Unterspannbahn & Schieferdeckung", description: "Verlegung von diffusionsoffener Bahn, Lattung und Schiefer." },
    "vid-04": { title: "Dachausbau Trockenbau & Schrägen", description: "Präzise Gipskartonmontage an Dachschrägen." },
    "vid-05": { title: "Mehrlagiger Gips-Feinputz", description: "Glatter Feinputz auf neu beplankten Innenwänden." },
    "vid-06": { title: "Dachstudio mit Velux-Oberlicht", description: "Fertig verputzter Dachraum mit sauberem Lichtausschnitt." },
    "vid-07": { title: "Anbau-Fundamente & Entwässerung", description: "Streifenfundamente, Feuchtesperre und Grundleitungen." },
    "vid-08": { title: "Rohbau & Verglasung Hinteranbau", description: "Baufortschritt vom Unterbau bis zu den Terrassentüren." },
    "vid-09": { title: "RSJ-Stahlträger & Deckenbeplankung", description: "Brandschutzverkleidung eines Stahlträgers im Wohnraum." },
    "vid-10": { title: "Flur- & Bogen-Verputzung", description: "Durchgehender Flurputz bis zu den Gartentüren." },
    "vid-11": { title: "Akustikwand & Trockenbau", description: "Schallgedämmte Trockenbauwände bereit für den Feinputz." },
    "vid-12": { title: "Holzdecke & frisch verputzte Wand", description: "Kontrast zwischen Naturholzdecke und glattem Putz." },
    "vid-13": { title: "Rohmauerwerk & Fensterlaibung", description: "Kontrolle der tragenden Ziegelstruktur während der Sanierung." },
    "vid-14": { title: "Fertig verputztes Schlafzimmer", description: "Endkontrolle der abgetrockneten Putzflächen." },
    "vid-15": { title: "Gewerbliche Metallständer & Decken", description: "Büro- und Ladenausbau mit Stahlständerwänden." },
    "vid-16": { title: "Hauswirtschaftsraum & Innenausbau", description: "Baustellenrundgang während der Komplettsanierung." },
  },
  fr: {
    "vid-01": { title: "Réfection Complète de Toiture", description: "Visite de chantier : dépose, charpente et étanchéité." },
    "vid-02": { title: "Inspection Noue & Charpente", description: "Vérification structurelle des chevrons et maçonnerie." },
    "vid-03": { title: "Écran Respirant & Pose d'Ardoise", description: "Installation de l'écran sous-toiture, liteaux et ardoises." },
    "vid-04": { title: "Doublage & Plafond Rampant Combles", description: "Pose de plaques de plâtre sous rampants." },
    "vid-05": { title: "Enduit de Lissage Multi-Couches", description: "Finition plâtre lisse sur cloisons neuves." },
    "vid-06": { title: "Suite sous Combles avec Velux", description: "Pièce enduite avec embrasure de fenêtre de toit." },
    "vid-07": { title: "Fondations, Arase & Drainage", description: "Tranchées, barrière étanche et soubassements." },
    "vid-08": { title: "Gros Œuvre & Menuiseries Extension", description: "Progression du radier aux baies vitrées." },
    "vid-09": { title: "Encoffrement Coupe-Feu Poutre RSJ", description: "Habillage plâtre coupe-feu de la poutre acier." },
    "vid-10": { title: "Enduit Couloir & Arche", description: "Plâtrerie complète du hall jusqu'aux portes-fenêtres." },
    "vid-11": { title: "Cloison Acoustique & Jointoiement", description: "Cloisons acoustiques prêtes pour finition." },
    "vid-12": { title: "Plafond Bois & Mur Fraîchement Enduit", description: "Contraste entre bois naturel et enduit lisse." },
    "vid-13": { title: "Maçonnerie à Nu & Ouverture Fenêtre", description: "Inspection structurelle lors de la réhabilitation." },
    "vid-14": { title: "Chambre Enduite Prête à Peindre", description: "Contrôle final de la planéité des murs." },
    "vid-15": { title: "Ossature Métallique Commerciale", description: "Cloisons acier et plafonds pour bureaux et boutiques." },
    "vid-16": { title: "Visite Rénovation Intérieure", description: "Suivi d'avancement d'une rénovation résidentielle." },
  },
  ar: {
    "vid-01": { title: "ترميم كامل للسقف المائل", description: "جولة ميدانية أثناء فك القرميد القديم وفحص الأخشاب." },
    "vid-02": { title: "فحص وادي السقف والعوارض", description: "فحص إنشائي دقيق للعوارض الخشبية والجدران." },
    "vid-03": { title: "تركيب الغشاء التنفسي والإردواز", description: "تثبيت العازل التنفسي والأخشاب وألواح الإردواز." },
    "vid-04": { title: "تبطين أسقف العلية بالجبس", description: "تركيب ألواح الجبس بدقة على الأسقف المائلة." },
    "vid-05": { title: "لياسة ناعمة متعددة الطبقات", description: "تطبيق طبقة اللياسة النهائية الناعمة." },
    "vid-06": { title: "جناح علية مع نافذة Velux", description: "غرفة ملبسة باللياسة مع فتحة منور سقف متقنة." },
    "vid-07": { title: "أساسات التوسعة والصرف الصحي", description: "حفر الأساسات ووضع العازل المائي وبناء القواعد." },
    "vid-08": { title: "أعمال الأرضيات وأبواب التوسعة", description: "تطور العمل من التأسيس حتى تركيب الأبواب الزجاجية." },
    "vid-09": { title: "تغليف الجسر الحديدي RSJ", description: "تغليف الجسر الفولاذي بألواح مقاومة للحريق." },
    "vid-10": { title: "لياسة الممر والأقواس الداخلية", description: "تشطيب كامل الممر حتى أبواب الحديقة الخلفية." },
    "vid-11": { title: "جدران عازلة للصوت", description: "تجهيز الغرف بألواح جبس معزولة صوتياً." },
    "vid-12": { title: "سقف خشبي وجدار ملبس حديثاً", description: "تناغم السقف الخشبي الطبيعي مع اللياسة الناعمة." },
    "vid-13": { title: "فحص الطوب العاري وإطار النافذة", description: "معاينة الهيكل الإنشائي أثناء التجديد الشامل." },
    "vid-14": { title: "غرفة نوم ملبسة جاهزة للدهان", description: "الفحص النهائي لاستواء الجدران والأسقف." },
    "vid-15": { title: "قواطع معدنية وأسقف تجارية", description: "تجهيز المكاتب والمتاجر بالهياكل المعدنية." },
    "vid-16": { title: "جولة في موقع التجديد الداخلي", description: "متابعة تقدم الأعمال في مشروع تجديد سكني." },
  },
};
