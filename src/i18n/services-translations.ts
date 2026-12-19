import type { Locale } from "@/i18n/dictionaries";

export interface LocalizedServiceDetails {
  overview: string;
  deliverables: string[];
  timeline: string;
  guarantee: string;
}

type ExtraLocale = Exclude<Locale, "en">;

export const SERVICE_DETAILS_I18N: Record<
  ExtraLocale,
  Record<string, LocalizedServiceDetails>
> = {
  de: {
    "complete-house-renovations": {
      overview:
        "Unser schlüsselfertiger Komplettservice führt Immobilien zurück bis auf das Rohmauerwerk und baut jedes System nach modernen architektonischen Standards neu auf. Wir koordinieren Stahlbau, Feuchtigkeitssanierung, Elektro- und Heizungsinstallation, Wärmedämmung, Putz und Maßausbau aus einer Hand.",
      deliverables: [
        "Vollständiger Rückbau bis auf das Mauerwerk und Entsorgung",
        "Stahlträger-Einbau (RSJ) und Building-Control-Abnahme",
        "Komplette Elektro-Neuinstallation & Heizung/Sanitär",
        "PIR-Wärmedämmung, Akustik-Trockenbau & Glattputz",
        "Küche, Bad, Bodenbeläge, Tischlerarbeiten & Malerarbeiten",
      ],
      timeline: "8–16 Wochen",
      guarantee: "10 Jahre Strukturgarantie",
    },
    "property-refurbishment": {
      overview:
        "Ob Modernisierung eines Familienhauses oder Aufwertung einer Kapitalanlage – unser Sanierungsteam liefert schnelle, vorschriftenkonforme Modernisierungen für maximalen Werterhalt.",
      deliverables: [
        "Grundrissänderung & Trockenbau-Trennwände",
        "Brandschutztüren, Rauchmelder & Schallschutz",
        "Komplettputz, Bodenbeläge & moderne Malerarbeiten",
        "Fassadensanierung und atmungsaktiver Silikonputz",
      ],
      timeline: "4–10 Wochen",
      guarantee: "5 Jahre Gewährleistung",
    },
    "kitchen-renovation": {
      overview:
        "Moderne Küchen verlangen präzise Abstimmung zwischen Statik und Innenausbau. Wir entfernen tragende Wände mit geprüften Stahlträgern, verlegen Fußbodenheizung und Feinsteinzeug und montieren Maßküchen mit Stein-Arbeitsplatten.",
      deliverables: [
        "Durchbruch tragender Wände & RSJ-Stahlträger",
        "Rohinstallation für Wasser, Gas, Abluft & Lichtkonzept",
        "Maßgefertigte Küchenmöbel, Quarz-Arbeitsplatten & Kochinseln",
        "Großformatiges Feinsteinzeug oder Echtholzparkett",
      ],
      timeline: "3–6 Wochen",
      guarantee: "5 Jahre Montagegarantie",
    },
    "bathroom-renovation": {
      overview:
        "Wir bauen Bäder, die dauerhaft dicht und zeitlos elegant sind. Jeder Nassbereich erhält wasserdichte Bauplatten und Flüssigabdichtung vor der laser-nivellierten Verlegung von Feinsteinzeug.",
      deliverables: [
        "Kompletter Rückbau & feuchteresistente Bauplatten",
        "Unterputz-Armaturen, wandhängende WCs & Handtuchheizkörper",
        "Rektifiziertes Feinsteinzeug & Epoxidharz-Verfugung",
        "Ablufttechnik & beleuchtete Wandnischen",
      ],
      timeline: "2–3 Wochen",
      guarantee: "10 Jahre Abdichtungsgarantie",
    },
    "loft-conversions": {
      overview:
        "Gewinnen Sie wertvollen Wohnraum ohne Gartenverlust. Wir realisieren First-Stahlträger, Deckenbalken, Dachgauben, PIR-Hochleistungsdämmung und maßgefertigte Treppen nach britischen Bauvorschriften.",
      deliverables: [
        "Einbau von Stahl-First- und Pfettenträgern",
        "Gaubenbau, Velux-Dachfenster & französische Balkone",
        "Part-L-konforme PIR-Wärmedämmung & Dampfsperre",
        "Maßtreppen & En-Suite-Badezimmerinstallation",
      ],
      timeline: "6–10 Wochen",
      guarantee: "10 Jahre Strukturgarantie",
    },
    "house-extensions": {
      overview:
        "Unsere Anbauten fügen sich harmonisch in den Bestand ein oder setzen bewusste architektonische Kontraste – auf tiefgegründeten Fundamenten mit Kerndämmung, Warmdach und Anthrazit-Verglasung.",
      deliverables: [
        "Aushub, Streifenfundamente & Entwässerung",
        "Zweischaliges Mauerwerk mit Wärmedämmung",
        "Warm-Flachdächer, Steildächer & Glas-Oberlichter",
        "Faltschiebetüren & hochwertiger Außenputz",
      ],
      timeline: "10–16 Wochen",
      guarantee: "10 Jahre Strukturgarantie",
    },
    "interior-design": {
      overview:
        "Wir verbinden Gestaltungsvision mit baulicher Machbarkeit – von maßgefertigten Kamin-Medienwänden und Wandvertäfelungen bis hin zu indirekter LED-Beleuchtung.",
      deliverables: [
        "Raumplanung & 3D-Ausbaukonzepte",
        "Maßgefertigte Medienwände & Kamineinfassungen",
        "Architektonisches Lichtdesign & Smart-Steuerung",
        "Abgestimmte Material-, Stein- und Farbkonzepte",
      ],
      timeline: "2–6 Wochen",
      guarantee: "5 Jahre Handwerksgarantie",
    },
    flooring: {
      overview:
        "Ein perfekter Boden beginnt beim Untergrund. Wir bereiten Estriche und Holzböden mit Nivelliermassen und Trittschalldämmung vor, bevor Fischgrät-Parkett, LVT oder Naturstein verlegt wird.",
      deliverables: [
        "Selbstnivellierende Ausgleichsmassen & Feuchtesperren",
        "Fischgrät- und Landhausdielen-Parkett",
        "Großformat-Feinsteinzeug & Natursteinverlegung",
        "Türzargen-Unterschnitt & bündige Übergangsprofile",
      ],
      timeline: "3–10 Tage",
      guarantee: "5 Jahre Verlegegarantie",
    },
    "painting-and-decorating": {
      overview:
        "Unsere Maler arbeiten ausschließlich auf fachgerecht vorbereiteten Untergründen – mit Tiefgrund, staubfreiem Festool-Schliff und strapazierfähigen Matt- und Seidenlacken.",
      deliverables: [
        "Staubfreies Schleifen & Acryl-Fugen",
        "Grundierung & mehrschichtige Premium-Dispersion",
        "Spritzlackierung für Türen und Holzwerk",
        "Atmungsaktive Fassaden- und Mauerwerksanstriche",
      ],
      timeline: "1–3 Wochen",
      guarantee: "3 Jahre Oberflächengarantie",
    },
    plastering: {
      overview:
        "Putz bestimmt die Lichtwirkung jedes Raumes. Unsere Putzer liefern spiegelglatte Wände, scharfe Kantenschutze, Trockenbau und witterungsbeständigen Silikon-Außenputz.",
      deliverables: [
        "Zweilagiger Gips-Feinputz (Thistle Multi-Finish)",
        "Gedämmter Trockenbau & Q3/Q4-Verspachtelung",
        "Unterputze & Sanierputz bei Feuchtigkeit",
        "Silikon- und Edelputz für Außenfassaden",
      ],
      timeline: "3–14 Tage",
      guarantee: "5 Jahre Haftungsgarantie",
    },
    tiling: {
      overview:
        "Mit Laserlinien und Nivelliersystemen planen wir komplexe Fliesenbilder mit symmetrischen Schnitten, Gehrungskanten und fleckenresistenten Fugen.",
      deliverables: [
        "Entkopplungsmatten für Fußbodenheizung & Holz",
        "Rektifiziertes Feinsteinzeug & Naturstein",
        "Gehrungsschnitte, Nischen & Metallprofile",
        "Epoxid- und Flexfugenmörtel",
      ],
      timeline: "3–10 Tage",
      guarantee: "5 Jahre Verlegegarantie",
    },
    roofing: {
      overview:
        "Wir schützen Ihr Gebäude von oben. Unsere Dachdecker decken ab bis auf die Sparren, verlegen atmungsaktive Unterspannbahnen, Konterlattung, Schiefer/Ziegel und Code-4-Bleianschlüsse.",
      deliverables: [
        "Kompletter Rückbau & Sparrensanierung",
        "Diffusionsoffene Bahnen & imprägnierte Dachlatten",
        "Naturschiefer, Tonziegel & Anthrazit-Dachsteine",
        "EPDM/GRP-Flachdächer & Kamin-Bleieinfassung",
      ],
      timeline: "1–3 Wochen",
      guarantee: "15 Jahre Dichtigkeitsgarantie",
    },
    landscaping: {
      overview:
        "Erweitern Sie Ihren Wohnraum ins Grüne mit fachgerechter Entwässerung, verdichtetem Unterbau, Feinsteinzeug-Terrassen und verputzten Gartenmauern.",
      deliverables: [
        "Erdarbeiten, Drainagen & ACO-Entwässerungsrinnen",
        "Feinsteinzeug- und Sandsteinterrassen im Mörtelbett",
        "Verputzte Stützmauern & Torpfeiler",
        "Einfahrten, Gartenwege, Stufen & Außenlicht",
      ],
      timeline: "1–4 Wochen",
      guarantee: "5 Jahre Tiefbaugarantie",
    },
    "commercial-shop-renovation": {
      overview:
        "Minimieren Sie Ausfallzeiten und stärken Sie Ihre Markenpräsenz. Wir liefern Ladenbau, Schaufenster, Akustikdecken und robuste Gewerbeböden im straffen Zeitplan.",
      deliverables: [
        "Schneller Rückbau auch außerhalb der Geschäftszeiten",
        "Schaufensteranlagen, Werbeträger & Fassadenputz",
        "Abgehängte MF-Decken & Lichtraster",
        "Strapazierfähige Gewerbeböden & Thekenbau",
      ],
      timeline: "2–8 Wochen",
      guarantee: "5 Jahre Gewerbegarantie",
    },
    "office-fit-out": {
      overview:
        "Moderne Arbeitswelten für hohe Konzentration und akustischen Komfort – mit Metallständerwänden, Glasbüros, MF-Decken und koordinierter Haustechnik.",
      deliverables: [
        "Akustische Metallständer- & Glastrennwände",
        "Systemdecken & integrierte LED-Panels",
        "Teeküchen, Sozialräume & Sanitäranlagen",
        "Komplette Elektro-, Daten- & Klimakoordination",
      ],
      timeline: "3–10 Wochen",
      guarantee: "5 Jahre Gewerbegarantie",
    },
    "building-maintenance": {
      overview:
        "Schützen Sie Wohn- und Gewerbeportfolios mit schneller Instandhaltung – von Dachreparaturen und Bleianschlüssen bis zu Mauerwerks- und Feuchtigkeitssanierung.",
      deliverables: [
        "Schnelle Dach-, Rinnen- und Bleireparaturen",
        "Fugensanierung, Sturzwechsel & Trockenlegung",
        "Planmäßige Objekt- und Gewerbe-Wartung",
        "Versicherungsschaden-Instandsetzung",
      ],
      timeline: "Reaktion in derselben Woche",
      guarantee: "Meistergeprüfte Ausführung",
    },
    "construction-services": {
      overview:
        "Tiefbau, Fundamente, Stahlträger-Montage und Generalunternehmung durch erfahrene Bauleiter und geprüfte Fachkolonnen.",
      deliverables: [
        "Baufeldräumung, Fundamente & Grundleitungen",
        "Stahlbau-Fertigung & Kran-/Stützenmontage",
        "Verblendmauerwerk, Porenbeton & Kerndämmung",
        "Bauleitung & Arbeitssicherheit (CDM)",
      ],
      timeline: "Projektabhängig",
      guarantee: "10 Jahre Strukturgarantie",
    },
  },
  fr: {
    "complete-house-renovations": {
      overview:
        "Notre service clé en main remet le bâtiment à nu jusqu'à la brique et reconstruit chaque système selon les standards architecturaux modernes : structure acier, assèchement, électricité, chauffage, isolation thermique, plâtrerie et finitions.",
      deliverables: [
        "Curage complet jusqu'à la brique et évacuation",
        "Charpente acier RSJ et validation Building Control",
        "Réfection électrique complète & plomberie/chauffage",
        "Isolation PIR, doublage acoustique & enduit lisse",
        "Cuisines, salles de bain, sols, menuiserie & peinture",
      ],
      timeline: "8–16 semaines",
      guarantee: "Garantie structurelle 10 ans",
    },
    "property-refurbishment": {
      overview:
        "Modernisation de résidences familiales ou d'immeubles de rapport : notre équipe réalise des réhabilitations rapides, conformes et à forte valeur ajoutée.",
      deliverables: [
        "Reconfiguration intérieure & cloisons sèches",
        "Portes coupe-feu, détection & isolation acoustique",
        "Plâtrerie intégrale, sols & peinture contemporaine",
        "Réparation de façade et enduit silicone respirant",
      ],
      timeline: "4–10 semaines",
      guarantee: "Garantie travaux 5 ans",
    },
    "kitchen-renovation": {
      overview:
        "Les cuisines modernes exigent une coordination parfaite entre structure et menuiserie. Nous ouvrons les murs porteurs avec poutres RSJ certifiées, posons le chauffage au sol et installons des cuisines sur mesure.",
      deliverables: [
        "Ouverture de mur porteur & poutre acier RSJ",
        "Réseaux plomberie, gaz, extraction & éclairage",
        "Mobilier sur mesure, plans quartz/granit & îlots",
        "Grès cérame grand format ou parquet chêne",
      ],
      timeline: "3–6 semaines",
      guarantee: "Garantie pose 5 ans",
    },
    "bathroom-renovation": {
      overview:
        "Nous concevons des salles de bain durables et étanches. Chaque zone humide reçoit des panneaux hydrofuges et une membrane d'étanchéité avant la pose au laser du grès cérame.",
      deliverables: [
        "Dépose complète & panneaux hydrofuges",
        "Robinetterie encastrée, WC suspendus & sèche-serviettes",
        "Carrelage porcelaine rectifié & joints époxy",
        "Ventilation mécanique & niches LED encastrées",
      ],
      timeline: "2–3 semaines",
      guarantee: "Garantie étanchéité 10 ans",
    },
    "loft-conversions": {
      overview:
        "Gagnez une surface précieuse sans réduire votre jardin. Nous réalisons poutres faîtières acier, planchers, lucarnes, isolation PIR et escaliers sur mesure conformes aux normes britanniques.",
      deliverables: [
        "Pose de poutres faîtières et pannes en acier",
        "Construction de lucarnes, Velux & garde-corps",
        "Isolation thermique PIR conforme Part L",
        "Escalier sur mesure & salle d'eau attenante",
      ],
      timeline: "6–10 semaines",
      guarantee: "Garantie structurelle 10 ans",
    },
    "house-extensions": {
      overview:
        "Conçues pour s'intégrer harmonieusement ou créer un contraste contemporain, nos extensions reposent sur des fondations calculées avec murs creux isolés et menuiseries anthracite.",
      deliverables: [
        "Terrassement, fondations & réseaux d'évacuation",
        "Murs double paroi brique/bloc avec isolation PIR",
        "Toits plats chauds, toits en pente & verrières",
        "Baies vitrées pliantes/coulissantes & enduit",
      ],
      timeline: "10–16 semaines",
      guarantee: "Garantie structurelle 10 ans",
    },
    "interior-design": {
      overview:
        "Nous relions vision esthétique et faisabilité technique : murs média avec cheminée linéaire, boiseries décoratives, corniches LED et palettes de matériaux.",
      deliverables: [
        "Agencement d'espace & plans 3D",
        "Murs média sur mesure & cheminées encastrées",
        "Conception lumineuse & domotique",
        "Sélection pierre, bois, peintures & quincaillerie",
      ],
      timeline: "2–6 semaines",
      guarantee: "Garantie artisanale 5 ans",
    },
    flooring: {
      overview:
        "Un sol parfait commence par le support. Nous préparons chapes et planchers avec ragréage et sous-couches acoustiques avant la pose de parquet bâton rompu, LVT ou pierre.",
      deliverables: [
        "Ragréage autolissant & barrières anti-humidité",
        "Pose de parquet chêne bâton rompu & lames larges",
        "Grès cérame grand format & pierre naturelle",
        "Détalonnage de portes & seuils affleurants",
      ],
      timeline: "3–10 jours",
      guarantee: "Garantie pose 5 ans",
    },
    "painting-and-decorating": {
      overview:
        "Nos peintres interviennent sur des supports préparés : impression sur plâtre neuf, ponçage aspiré Festool et application de peintures mates et laques satinées.",
      deliverables: [
        "Ponçage sans poussière & joints acryliques",
        "Couche d'impression & finitions mates haut de gamme",
        "Laquage au pistolet des portes et boiseries",
        "Revêtements de façade respirants et durables",
      ],
      timeline: "1–3 semaines",
      guarantee: "Garantie finition 3 ans",
    },
    plastering: {
      overview:
        "La plâtrerie révèle la lumière de chaque pièce. Nos plâtriers livrent des murs lisses comme du verre, des arêtes nettes, des doublages isolants et des enduits extérieurs K-Rend.",
      deliverables: [
        "Enduit de lissage bi-couche haute finition",
        "Doublage isolant & traitement des joints",
        "Sous-enduits & mortiers hydrofuges",
        "Enduits extérieurs silicone et monocouche",
      ],
      timeline: "3–14 jours",
      guarantee: "Garantie adhérence 5 ans",
    },
    tiling: {
      overview:
        "À l'aide de niveaux laser et croisillons autonivelants, nous réalisons des calepinages précis avec coupes d'onglet et joints époxy antitaches.",
      deliverables: [
        "Nattes de désolidarisation sur plancher chauffant",
        "Grès cérame rectifié & marbre naturel",
        "Coupes d'onglet, niches & profilés brossés",
        "Joints époxy et polymères flexibles",
      ],
      timeline: "3–10 jours",
      guarantee: "Garantie pose 5 ans",
    },
    roofing: {
      overview:
        "Nous protégeons votre bien par le haut : dépose jusqu'aux chevrons, écran sous-toiture respirant, liteaux traités, ardoise ou tuile et abergements en plomb Code 4.",
      deliverables: [
        "Dépose complète & reprise de charpente",
        "Écrans perméables à la vapeur & liteaux traités",
        "Ardoise naturelle, terre cuite & tuiles anthracite",
        "Toitures plates EPDM/GRP & zinguerie plomb",
      ],
      timeline: "1–3 semaines",
      guarantee: "Garantie étanchéité 15 ans",
    },
    landscaping: {
      overview:
        "Prolongez votre espace de vie à l'extérieur : drainage, fond de forme compacté, dallage grès cérame ou grès indien et murets enduits.",
      deliverables: [
        "Terrassement, drains & caniveaux ACO",
        "Terrasses porcelaine & pierre sur lit de mortier",
        "Murs de soutènement enduits & piliers",
        "Allées, marches, bordures & éclairage extérieur",
      ],
      timeline: "1–4 semaines",
      guarantee: "Garantie ouvrage 5 ans",
    },
    "commercial-shop-renovation": {
      overview:
        "Réduisez les temps d'arrêt et valorisez votre enseigne : façades commerciales, faux plafonds, éclairage de mise en valeur et sols haute résistance.",
      deliverables: [
        "Curage rapide hors horaires d'ouverture",
        "Vitrines, cadres d'enseigne & ravalement",
        "Plafonds suspendus MF & éclairage architectural",
        "Sols commerciaux intensifs & comptoirs",
      ],
      timeline: "2–8 semaines",
      guarantee: "Garantie commerciale 5 ans",
    },
    "office-fit-out": {
      overview:
        "Créez des bureaux performants et silencieux grâce à nos cloisons acoustiques métalliques et vitrées, plafonds MF et coordination CVC/courants faibles.",
      deliverables: [
        "Cloisons acoustiques acier & vitrages toute hauteur",
        "Plafonds suspendus & dalles LED intégrées",
        "Espaces détente, tisaneries & sanitaires",
        "Coordination complète électricité, data & CVC",
      ],
      timeline: "3–10 semaines",
      guarantee: "Garantie commerciale 5 ans",
    },
    "building-maintenance": {
      overview:
        "Protégez vos actifs immobiliers par une maintenance réactive : fuites de toiture, plomb, rejointoiement, reprises de plâtre et traitement de l'humidité.",
      deliverables: [
        "Réparations urgentes toiture, gouttières & plomb",
        "Rejointoiement brique, linteaux & assèchement",
        "Contrats d'entretien résidentiel et tertiaire",
        "Remise en état après sinistre",
      ],
      timeline: "Intervention sous 7 jours",
      guarantee: "Travail garanti",
    },
    "construction-services": {
      overview:
        "Travaux de génie civil et gros œuvre dirigés par des conducteurs de travaux expérimentés : fondations, charpentes métalliques, maçonnerie et entreprise générale.",
      deliverables: [
        "Préparation de terrain, fondations & VRD",
        "Fourniture et pose de charpente acier RSJ",
        "Maçonnerie brique/bloc & isolation creuse",
        "Direction de chantier & conformité CDM",
      ],
      timeline: "Selon projet",
      guarantee: "Garantie structurelle 10 ans",
    },
  },
  ar: {
    "complete-house-renovations": {
      overview:
        "خدمتنا الشاملة بنظام تسليم المفتاح تعيد العقار إلى الطوب العاري وتعيد بناء كل الأنظمة وفق أعلى المعايير المعمارية الحديثة؛ من الجسور الحديدية وعزل الرطوبة إلى التمديدات الكهربائية والسباكة والعزل الحراري واللياسة والتشطيبات الفاخرة.",
      deliverables: [
        "تكسير وتجريد كامل حتى الطوب مع ترحيل المخلفات",
        "تركيب الجسور الحديدية (RSJ) وموافقات Building Control",
        "تأسيس كهرباء جديد بالكامل ونظام تدفئة وسباكة حديث",
        "عزل حراري PIR وألواح صوتية ولياسة ناعمة",
        "تجهيز المطابخ والحمامات والأرضيات والنجارة والدهان",
      ],
      timeline: "8–16 أسبوعاً",
      guarantee: "ضمان إنشائي 10 سنوات",
    },
    "property-refurbishment": {
      overview:
        "سواء كنت تجدد منزل العائلة أو تطور عقاراً استثمارياً، ينفذ فريقنا تحديثات سريعة ومطابقة للمواصفات البريطانية لرفع القيمة السوقية والجمالية للعقار.",
      deliverables: [
        "إعادة توزيع المساحات الداخلية والقواطع الجبسية",
        "أبواب مقاومة للحريق وكواشف دخان وعزل صوتي",
        "لياسة شاملة وأرضيات ودهانات عصرية",
        "ترميم الواجهات الخارجية وتلبيسها بسيليكون مقاوم",
      ],
      timeline: "4–10 أسابيع",
      guarantee: "ضمان تنفيذ 5 سنوات",
    },
    "kitchen-renovation": {
      overview:
        "تتطلب المطابخ الحديثة تنسيقاً دقيقاً بين الهندسة الإنشائية والنجارة الفاخرة. نزيل الجدران الحاملة بتركيب جسور RSJ معتمدة، ونجهز التدفئة الأرضية والبلاط ونركب الخزائن وأسطح الكوارتز بدقة متناهية.",
      deliverables: [
        "إزالة الجدران الحاملة وتركيب جسور RSJ الإنشائية",
        "تأسيس السباكة والغاز والشفط والإضاءة الذكية",
        "تركيب الخزائن المخصصة وأسطح الكوارتز والجزيرة",
        "تركيب أرضيات البورسلين الكبير أو الباركيه الهندسي",
      ],
      timeline: "3–6 أسابيع",
      guarantee: "ضمان تركيب 5 سنوات",
    },
    "bathroom-renovation": {
      overview:
        "نبني حمامات مقاومة للتسرب تدوم طويلاً. يتم تبطين كل منطقة رطبة بألواح عازلة للماء وطبقات عزل سائل قبل تركيب البورسلين بالليزر.",
      deliverables: [
        "إزالة كاملة وتبطين بألواح مقاومة للرطوبة",
        "خلاطات مخفية ومراحيض معلقة وسخانات مناشف كروم",
        "بلاط بورسلين مقصوص بالليزر وترويبة إيبوكسي",
        "تهوية ميكانيكية وتجاويف جدارية بإضاءة LED",
      ],
      timeline: "2–3 أسابيع",
      guarantee: "ضمان عزل مائي 10 سنوات",
    },
    "loft-conversions": {
      overview:
        "استثمر مساحة السطح دون التضحية بالحديقة. نصمم وننفذ الجسور الفولاذية العلوية، الدومر، نوافذ Velux، العزل الحراري PIR، والسلالم المخصصة وفق أنظمة البناء البريطانية.",
      deliverables: [
        "تركيب الجسور الحديدية العلوية والروافد",
        "بناء الدومر وتركيب نوافذ السقف Velux",
        "عزل حراري PIR مطابق لمعيار Part L البريطاني",
        "نجارة السلالم المخصصة وتأسيس حمام ملحق",
      ],
      timeline: "6–10 أسابيع",
      guarantee: "ضمان إنشائي 10 سنوات",
    },
    "house-extensions": {
      overview:
        "توسعات مصممة لتتناغم مع البناء القائم أو تضيف طابعاً معمارياً حديثاً، تُبنى على أساسات هندسية وجدران مزدوجة معزولة وأسقف دافئة وأبواب زجاجية أنثراسايت.",
      deliverables: [
        "أعمال الحفر والأساسات وشبكات الصرف الصحي",
        "بناء جدران مزدوجة (طوب وبلوك) مع عزل حراري",
        "أسقف مسطحة دافئة أو مائلة مع مناور زجاجية",
        "أبواب سحاب/طي ألمنيوم وتشطيب واجهات خارجية",
      ],
      timeline: "10–16 أسبوعاً",
      guarantee: "ضمان إنشائي 10 سنوات",
    },
    "interior-design": {
      overview:
        "نجمع بين الرؤية التصميمية وقابلية التنفيذ الهندسي؛ من جدران التلفاز والمدافئ المدمجة إلى التكسيات الخشبية وتوزيع الإضاءة المخفية.",
      deliverables: [
        "تخطيط المساحات والمفاهيم المعمارية ثلاثية الأبعاد",
        "تصميم وبناء جدران الميديا والمدافئ المدمجة",
        "تصميم الإضاءة المعمارية والمفاتيح الذكية",
        "اختيار جداول الرخام والأخشاب والألوان والإكسسوارات",
      ],
      timeline: "2–6 أسابيع",
      guarantee: "ضمان حرفية 5 سنوات",
    },
    flooring: {
      overview:
        "الأرضية المتقنة تبدأ من القاعدة. نجهز الأرضيات الخرسانية والخشبية بمواد التسوية الذاتية والعزل الصوتي قبل تركيب الباركيه الهيرينغبون أو البورسلين أو الفينيل الفاخر.",
      deliverables: [
        "تسوية ذاتية للأرضيات وعوازل الرطوبة",
        "تركيب باركيه البلوط الهندسي بنقشة هيرينغبون",
        "تركيب البورسلين كبير المقاس والحجر الطبيعي",
        "قص أسفل الأبواب وتركيب الفواصل المخفية",
      ],
      timeline: "3–10 أيام",
      guarantee: "ضمان تركيب 5 سنوات",
    },
    "painting-and-decorating": {
      overview:
        "يعمل فريق الدهان لدينا على أسطح مجهزة أصولاً؛ عبر التأسيس (Mist-coat) والصنفرة الخالية من الغبار وتطبيق دهانات مطفية وساتان عالية الجودة.",
      deliverables: [
        "صنفرة بدون غبار ومعالجة الفواصل بدقة",
        "تأسيس الجدران الجديدة وطلاء متعدد الطبقات",
        "رش الأبواب والأخشاب بطلاء احترافي ناعم",
        "دهانات واجهات خارجية مقاومة للعوامل الجوية",
      ],
      timeline: "1–3 أسابيع",
      guarantee: "ضمان تشطيب 3 سنوات",
    },
    plastering: {
      overview:
        "اللياسة تحدد جودة الإضاءة في كل غرفة. يقدم معلمو اللياسة لدينا جدراناً مستوية كالمرآة وزوايا حادة وتجفيفاً معزولاً وتلبيس واجهات K-Rend.",
      deliverables: [
        "لياسة جبسية ناعمة من طبقتين",
        "ألواح جبس معزولة وتلبيس جدران الطوب",
        "طبقات تأسيس ومعالجة الرطوبة بالأسمنت",
        "لياسة واجهات خارجية بالسيليكون والمونوكوش",
      ],
      timeline: "3–14 يوماً",
      guarantee: "ضمان ثبات 5 سنوات",
    },
    tiling: {
      overview:
        "باستخدام خطوط الليزر وأنظمة التسوية الميكانيكية، ننفذ مخططات البلاط المعقدة بقصات متوازنة وزوايا مشطوفة (Mitred) وترويبة مقاومة للبقع.",
      deliverables: [
        "تركيب أغشية الفصل فوق التدفئة الأرضية",
        "بورسلين مقصوص بالليزر ورخام طبيعي",
        "قص زوايا 45 درجة وتجاويف جدارية",
        "ترويبة إيبوكسي وبوليمر مرنة",
      ],
      timeline: "3–10 أيام",
      guarantee: "ضمان تنفيذ 5 سنوات",
    },
    roofing: {
      overview:
        "نحمي عقارك من الأعلى؛ نجرد السقف القديم حتى العوارض الخشبية، ونركب الأغشية التنفسية والعوارض المعالجة والقرميد أو الإردواز الطبيعي وأعمال الرصاص.",
      deliverables: [
        "تجريد السقف ومعالجة العوارض الخشبية",
        "تركيب الأغشية العازلة والأخشاب المعالجة",
        "ألواح إردواز طبيعي وقرميد أنثراسايت",
        "أسقف مسطحة EPDM/GRP وعزل مداخن بالرصاص",
      ],
      timeline: "1–3 أسابيع",
      guarantee: "ضمان عزل 15 سنة",
    },
    landscaping: {
      overview:
        "وسّع مساحة معيشتك للخارج عبر تصريف مياه هندسي، قواعد مدكوكة، بلاط بورسلين أو حجر هندي، وجدران استنادية ملبسة.",
      deliverables: [
        "أعمال الحفر وشبكات تصريف المياه ACO",
        "تراسات بورسلين وحجر طبيعي على مونة كاملة",
        "بناء وتلبيس الجدران الاستنادية والأعمدة",
        "ممرات ومداخل ودرجات وإضاءة حدائق",
      ],
      timeline: "1–4 أسابيع",
      guarantee: "ضمان إنشاء 5 سنوات",
    },
    "commercial-shop-renovation": {
      overview:
        "قلّل فترة التوقف وعزز حضور علامتك التجارية؛ ننفذ تجهيز المحلات والمطاعم والواجهات والإضاءة والأرضيات التجارية ضمن جداول زمنية قياسية.",
      deliverables: [
        "تجريد سريع للموقع خارج أوقات الدوام",
        "واجهات زجاجية وإطارات لوحات وتشطيب واجهات",
        "أسقف معلقة MF وشبكات إضاءة عرض",
        "أرضيات تجارية شديدة التحمل وكاونترات",
      ],
      timeline: "2–8 أسابيع",
      guarantee: "ضمان تجاري 5 سنوات",
    },
    "office-fit-out": {
      overview:
        "بيئات عمل عصرية توفر العزل الصوتي والجمال المعماري عبر القواطع المعدنية والزجاجية والأسقف المعلقة وتنسيق التكييف والكهرباء.",
      deliverables: [
        "قواطع معدنية وزجاجية عازلة للصوت",
        "أسقف معلقة وإضاءة LED مدمجة",
        "مطابخ خدمة وغرف استراحة ودورات مياه",
        "تنسيق كامل لشبكات الكهرباء والبيانات والتكييف",
      ],
      timeline: "3–10 أسابيع",
      guarantee: "ضمان تجاري 5 سنوات",
    },
    "building-maintenance": {
      overview:
        "احمِ عقاراتك السكنية والتجارية بصيانة سريعة الاستجابة تشمل إصلاح تسربات الأسقف والرصاص وإعادة التكحيل ومعالجة الرطوبة.",
      deliverables: [
        "إصلاحات طارئة للأسقف والمزاريب والرصاص",
        "إعادة تكحيل الطوب وتبديل الأعتاب ومعالجة الرطوبة",
        "عقود صيانة دورية للمباني السكنية والتجارية",
        "إعادة التأهيل بعد الأضرار والتأمين",
      ],
      timeline: "استجابة خلال نفس الأسبوع",
      guarantee: "تنفيذ مضمون الجودة",
    },
    "construction-services": {
      overview:
        "أعمال مدنية وإنشائية أساسية بإشراف مديري مواقع ذوي خبرة؛ من الأساسات والصرف الصحي إلى الهياكل الحديدية وأعمال البناء والمقاولات العامة.",
      deliverables: [
        "تجهيز الموقع والأساسات وشبكات الصرف",
        "تصنيع وتركيب الهياكل الحديدية RSJ",
        "بناء الطوب والبلوك والعزل الحراري المزدوج",
        "إدارة المقاول الرئيسي والالتزام بالسلامة CDM",
      ],
      timeline: "حسب المشروع",
      guarantee: "ضمان إنشائي 10 سنوات",
    },
  },
};
