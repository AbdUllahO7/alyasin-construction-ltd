import type { Locale } from "@/i18n/dictionaries";
import type { MediaCategory } from "@/data/media";

export interface PageMetaText {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export interface PagesDictionary {
  homeLabel: string;
  mediaCategories: Record<MediaCategory, string>;
  pages: {
    about: PageMetaText;
    services: PageMetaText;
    projects: PageMetaText;
    gallery: PageMetaText;
    videos: PageMetaText;
    testimonials: PageMetaText;
    faq: PageMetaText;
    contact: PageMetaText;
    privacy: PageMetaText;
    terms: PageMetaText;
  };
  serviceDetail: {
    disciplineSuffix: string;
    backToServices: string;
    scopeHeading: string;
    deliverablesHeading: string;
    timelineLabel: string;
    warrantyLabel: string;
    callPrefix: string;
    requestQuote: string;
    relatedHeading: string;
    overviewPrefix: string;
    guaranteeLabel: string;
    timelineUnit: string;
  };
  galleryUi: {
    showing: string;
    of: string;
    photosLabel: string;
    loadMore: string;
    remaining: string;
  };
  privacySections: Array<{ heading: string; body: string }>;
  termsSections: Array<{ heading: string; body: string }>;
}

export const PAGES_DICTIONARIES: Record<Locale, PagesDictionary> = {
  en: {
    homeLabel: "Home",
    mediaCategories: {
      All: "All",
      Extensions: "Extensions",
      Roofing: "Roofing",
      "Plastering & Interiors": "Plastering & Interiors",
      "Bathrooms & Tiling": "Bathrooms & Tiling",
      Commercial: "Commercial",
      "Landscaping & Exterior": "Landscaping & Exterior",
    },
    pages: {
      about: {
        eyebrow: "Registered UK Practice • Co. No. 17464761",
        title: "About ALYASIN CONSTRUCTION LTD",
        description:
          "Premier Manchester-based residential and commercial construction practice delivering structural integrity, refined finishes, and turnkey project management.",
        breadcrumb: "About",
      },
      services: {
        eyebrow: "17 Specialist Disciplines",
        title: "Residential & Commercial Construction Services",
        description:
          "Every discipline is delivered in-house by vetted UK tradespeople, structural engineers, and dedicated project managers under a single fixed-price contract.",
        breadcrumb: "Services",
      },
      projects: {
        eyebrow: "Portfolio",
        title: "Signature Residential & Commercial Projects",
        description:
          "Real site photography and completed architectural transformations delivered across Greater Manchester, Cheshire, and the North West.",
        breadcrumb: "Projects",
      },
      gallery: {
        eyebrow: "Visual Archive • 49 Site Photographs",
        title: "Architectural & Site Photography Gallery",
        description:
          "Filter by trade discipline, scroll infinitely, and open any photograph in our fullscreen zoomable LightGallery viewer with swipe and keyboard navigation.",
        breadcrumb: "Gallery",
      },
      videos: {
        eyebrow: "Site Reels • 16 Videos",
        title: "Construction Video Showcase",
        description:
          "Hover any card for instant preview or click to open our fullscreen cinema player across roofing, structural extensions, plastering, and commercial fit-outs.",
        breadcrumb: "Videos",
      },
      testimonials: {
        eyebrow: "Client Reputation",
        title: "What Our Clients Say",
        description:
          "99% client satisfaction across residential extensions, complete house renovations, roofing restorations, and commercial fit-outs.",
        breadcrumb: "Testimonials",
      },
      faq: {
        eyebrow: "Technical & Commercial Guidance",
        title: "Frequently Asked Questions",
        description:
          "Clear answers on UK Building Control, structural guarantees, fixed-price schedules, and how we manage your renovation from survey to handover.",
        breadcrumb: "FAQ",
      },
      contact: {
        eyebrow: "Manchester M22 8DA • ALYASIN",
        title: "Book Your On-Site Architectural Survey",
        description:
          "Speak directly with our construction director or submit your project brief for a fixed-price, itemised quotation within 48 hours.",
        breadcrumb: "Contact",
      },
      privacy: {
        eyebrow: "Legal & UK GDPR Compliance",
        title: "Privacy Policy",
        description:
          "How ALYASIN CONSTRUCTION LTD collects, uses, and protects your personal data under the UK General Data Protection Regulation (UK GDPR).",
        breadcrumb: "Privacy Policy",
      },
      terms: {
        eyebrow: "Commercial Governance",
        title: "Terms & Conditions",
        description:
          "Standard terms governing quotations, construction contracts, stage payments, and structural warranties for ALYASIN CONSTRUCTION LTD.",
        breadcrumb: "Terms",
      },
    },
    serviceDetail: {
      disciplineSuffix: "Discipline",
      backToServices: "Back to All Services",
      scopeHeading: "Architectural Scope & Engineering Overview",
      deliverablesHeading: "Included Deliverables",
      timelineLabel: "Typical Timeline",
      warrantyLabel: "Warranty",
      callPrefix: "Call",
      requestQuote: "Request Fixed-Price Quote",
      relatedHeading: "Complementary Services",
      overviewPrefix: "Delivered by ALYASIN CONSTRUCTION LTD to UK Building Regulations & British Standards.",
      guaranteeLabel: "10-Year Structural Guarantee",
      timelineUnit: "Project Specific",
    },
    galleryUi: {
      showing: "Showing",
      of: "of",
      photosLabel: "verified site photographs",
      loadMore: "Load More Photographs",
      remaining: "remaining",
    },
    privacySections: [
      {
        heading: "1. Data Controller Information",
        body: "This website is operated by ALYASIN CONSTRUCTION LTD, a private limited company registered in England and Wales under Company Number 17464761, with registered office at Mullacre Rd, Manchester M22 8DA, United Kingdom. Email: Muhammedalyasin2@gmail.com.",
      },
      {
        heading: "2. Information We Collect",
        body: "When you request a site survey or quotation, we collect your name, telephone number, property postcode, and project description solely for preparing estimates, scheduling site visits, and delivering contracted construction services.",
      },
      {
        heading: "3. Lawful Basis & Retention",
        body: "We process enquiry data on the basis of legitimate interest and pre-contractual steps. Project records, structural guarantees, and Building Control documentation are retained in accordance with UK statutory obligations. We never sell your data.",
      },
      {
        heading: "4. Your UK GDPR Rights",
        body: "You have the right to request access, rectification, or erasure of your personal data at any time via WhatsApp or by writing to Muhammedalyasin2@gmail.com.",
      },
    ],
    termsSections: [
      {
        heading: "1. Company Status",
        body: "All works are contracted with ALYASIN CONSTRUCTION LTD (Company Number 17464761, incorporated in England and Wales at Companies House, Cardiff). Registered office: Mullacre Rd, Manchester M22 8DA.",
      },
      {
        heading: "2. Quotations & Scope of Works",
        body: "Written quotations remain valid for 30 calendar days from issue and are based on an on-site structural and architectural inspection. Any client-requested variations are priced and approved in writing prior to execution.",
      },
      {
        heading: "3. Stage Payments & Building Control",
        body: "Projects operate on transparent milestone stage payments linked to verifiable site progress. Statutory Building Control inspections are coordinated where applicable.",
      },
      {
        heading: "4. Warranties & Governing Law",
        body: "Structural building works carry our written 10-year workmanship guarantee, subject to standard maintenance. These terms are governed by the laws of England and Wales.",
      },
    ],
  },
  de: {
    homeLabel: "Startseite",
    mediaCategories: {
      All: "Alle",
      Extensions: "Anbauten",
      Roofing: "Dacharbeiten",
      "Plastering & Interiors": "Putz & Innenausbau",
      "Bathrooms & Tiling": "Bäder & Fliesen",
      Commercial: "Gewerbe",
      "Landscaping & Exterior": "Außenanlagen",
    },
    pages: {
      about: {
        eyebrow: "Registriertes UK-Unternehmen • Nr. 17464761",
        title: "Über ALYASIN CONSTRUCTION LTD",
        description:
          "Führendes Bau- und Sanierungsunternehmen in Manchester für statische Bauqualität, edle Oberflächen und schlüsselfertige Projektsteuerung.",
        breadcrumb: "Über uns",
      },
      services: {
        eyebrow: "17 Fachdisziplinen",
        title: "Wohn- & Gewerbebauleistungen",
        description:
          "Jede Leistung wird intern von geprüften Fachkräften, Statikern und Bauleitern unter einem transparenten Festpreisvertrag ausgeführt.",
        breadcrumb: "Leistungen",
      },
      projects: {
        eyebrow: "Portfolio",
        title: "Ausgewählte Wohn- & Gewerbeprojekte",
        description:
          "Echte Baustellenfotografie und abgeschlossene Architekturprojekte in Greater Manchester, Cheshire und dem Nordwesten Englands.",
        breadcrumb: "Projekte",
      },
      gallery: {
        eyebrow: "Bildarchiv • 49 Baustellenfotos",
        title: "Architektur- & Baustellengalerie",
        description:
          "Filtern Sie nach Gewerk, scrollen Sie endlos und öffnen Sie jedes Foto im Vollbild-Viewer mit Zoom und Tastaturnavigation.",
        breadcrumb: "Galerie",
      },
      videos: {
        eyebrow: "Baustellen-Reels • 16 Videos",
        title: "Bauprojekte in Bewegung",
        description:
          "Fahren Sie über eine Karte für eine Sofortvorschau oder klicken Sie für den Vollbild-Player.",
        breadcrumb: "Videos",
      },
      testimonials: {
        eyebrow: "Kundenbewertungen",
        title: "Was unsere Kunden sagen",
        description:
          "99 % Kundenzufriedenheit bei Hausanbauten, Kernsanierungen, Dacharbeiten und Gewerbeausbauten.",
        breadcrumb: "Referenzen",
      },
      faq: {
        eyebrow: "Technische & Kaufmännische Hinweise",
        title: "Häufig gestellte Fragen",
        description:
          "Klare Antworten zu britischen Bauvorschriften, Strukturgarantien, Festpreisen und Bauablauf.",
        breadcrumb: "FAQ",
      },
      contact: {
        eyebrow: "Manchester M22 8DA • ALYASIN",
        title: "Vor-Ort-Besichtigung vereinbaren",
        description:
          "Sprechen Sie direkt mit unserer Bauleitung oder senden Sie Ihre Anfrage für ein verbindliches Festpreisangebot innerhalb von 48 Stunden.",
        breadcrumb: "Kontakt",
      },
      privacy: {
        eyebrow: "Rechtliches & UK-DSGVO",
        title: "Datenschutzerklärung",
        description:
          "Wie ALYASIN CONSTRUCTION LTD Ihre personenbezogenen Daten gemäß UK GDPR erhebt und schützt.",
        breadcrumb: "Datenschutz",
      },
      terms: {
        eyebrow: "Geschäftsbedingungen",
        title: "Allgemeine Geschäftsbedingungen",
        description:
          "Vertragsbedingungen für Angebote, Bauleistungen, Abschlagszahlungen und Gewährleistung.",
        breadcrumb: "AGB",
      },
    },
    serviceDetail: {
      disciplineSuffix: "Fachbereich",
      backToServices: "Zurück zu allen Leistungen",
      scopeHeading: "Architektonischer Umfang & Technische Ausführung",
      deliverablesHeading: "Enthaltene Leistungen",
      timelineLabel: "Typische Bauzeit",
      warrantyLabel: "Garantie",
      callPrefix: "Anrufen",
      requestQuote: "Festpreisangebot anfordern",
      relatedHeading: "Ergänzende Leistungen",
      overviewPrefix: "Ausgeführt durch ALYASIN CONSTRUCTION LTD gemäß UK Building Regulations.",
      guaranteeLabel: "10 Jahre Strukturgarantie",
      timelineUnit: "Projektabhängig",
    },
    galleryUi: {
      showing: "Angezeigt",
      of: "von",
      photosLabel: "verifizierten Baustellenfotos",
      loadMore: "Weitere Fotos laden",
      remaining: "verbleibend",
    },
    privacySections: [
      {
        heading: "1. Verantwortliche Stelle",
        body: "Diese Website wird von ALYASIN CONSTRUCTION LTD betrieben (Company No. 17464761, eingetragen in England und Wales, Mullacre Rd, Manchester M22 8DA, UK. E-Mail: Muhammedalyasin2@gmail.com).",
      },
      {
        heading: "2. Erhobene Daten",
        body: "Bei einer Angebots- oder Besichtigungsanfrage erheben wir Ihren Namen, Ihre Telefonnummer, Postleitzahl und Projektbeschreibung ausschließlich zur Angebotserstellung und Projektabwicklung.",
      },
      {
        heading: "3. Rechtsgrundlage & Speicherung",
        body: "Die Verarbeitung erfolgt zur Vertragsanbahnung und Erfüllung gesetzlicher Aufbewahrungspflichten. Wir verkaufen Ihre Daten niemals an Dritte.",
      },
      {
        heading: "4. Ihre Rechte (UK GDPR)",
        body: "Sie haben jederzeit das Recht auf Auskunft, Berichtigung oder Löschung Ihrer Daten über Muhammedalyasin2@gmail.com.",
      },
    ],
    termsSections: [
      {
        heading: "1. Unternehmensstatus",
        body: "Alle Verträge werden mit ALYASIN CONSTRUCTION LTD (Company No. 17464761, Companies House Cardiff, Sitz Mullacre Rd, Manchester M22 8DA) geschlossen.",
      },
      {
        heading: "2. Angebote & Leistungsumfang",
        body: "Schriftliche Festpreisangebote sind 30 Kalendertage gültig und basieren auf einer Vor-Ort-Besichtigung. Nachträge bedürfen der schriftlichen Freigabe.",
      },
      {
        heading: "3. Abschlagszahlungen & Bauabnahme",
        body: "Zahlungen erfolgen transparent nach überprüfbarem Baufortschritt. Behördliche Bauabnahmen werden fachgerecht koordiniert.",
      },
      {
        heading: "4. Gewährleistung & Anwendbares Recht",
        body: "Auf statische Bauleistungen gewähren wir 10 Jahre schriftliche Strukturgarantie. Es gilt das Recht von England und Wales.",
      },
    ],
  },
  fr: {
    homeLabel: "Accueil",
    mediaCategories: {
      All: "Tous",
      Extensions: "Extensions",
      Roofing: "Toiture",
      "Plastering & Interiors": "Plâtrerie & Intérieurs",
      "Bathrooms & Tiling": "Salles de Bain & Carrelage",
      Commercial: "Commercial",
      "Landscaping & Exterior": "Extérieurs & Paysage",
    },
    pages: {
      about: {
        eyebrow: "Société Enregistrée UK • N° 17464761",
        title: "À propos d'ALYASIN CONSTRUCTION LTD",
        description:
          "Entreprise générale du bâtiment à Manchester spécialisée en gros œuvre, finitions haut de gamme et gestion clé en main.",
        breadcrumb: "À propos",
      },
      services: {
        eyebrow: "17 Disciplines Spécialisées",
        title: "Services de Construction & Rénovation",
        description:
          "Chaque corps d'état est assuré par nos artisans qualifiés, ingénieurs structure et conducteurs de travaux sous contrat forfaitaire.",
        breadcrumb: "Services",
      },
      projects: {
        eyebrow: "Portfolio",
        title: "Projets Résidentiels & Commerciaux",
        description:
          "Photographies réelles de chantiers et réalisations architecturales à Manchester, dans le Cheshire et le Nord-Ouest.",
        breadcrumb: "Projets",
      },
      gallery: {
        eyebrow: "Archives Visuelles • 49 Photos",
        title: "Galerie Photographique de Chantiers",
        description:
          "Filtrez par métier, faites défiler et ouvrez chaque photo en plein écran avec zoom et navigation clavier.",
        breadcrumb: "Galerie",
      },
      videos: {
        eyebrow: "Vidéos de Chantier • 16 Reels",
        title: "Vitrine Vidéo des Travaux",
        description:
          "Survolez une carte pour un aperçu instantané ou cliquez pour ouvrir le lecteur plein écran.",
        breadcrumb: "Vidéos",
      },
      testimonials: {
        eyebrow: "Réputation Client",
        title: "Témoignages de Nos Clients",
        description:
          "99 % de satisfaction client sur nos extensions, rénovations complètes, toitures et agencements commerciaux.",
        breadcrumb: "Témoignages",
      },
      faq: {
        eyebrow: "Informations Techniques",
        title: "Questions Fréquentes",
        description:
          "Réponses claires sur les normes UK, garanties structurelles, devis forfaitaires et suivi de chantier.",
        breadcrumb: "FAQ",
      },
      contact: {
        eyebrow: "Manchester M22 8DA • ALYASIN",
        title: "Planifiez Votre Visite Technique",
        description:
          "Échangez avec notre direction technique ou envoyez votre demande pour recevoir un devis détaillé sous 48 heures.",
        breadcrumb: "Contact",
      },
      privacy: {
        eyebrow: "Conformité UK GDPR",
        title: "Politique de Confidentialité",
        description:
          "Comment ALYASIN CONSTRUCTION LTD collecte et protège vos données personnelles selon la réglementation UK GDPR.",
        breadcrumb: "Confidentialité",
      },
      terms: {
        eyebrow: "Gouvernance Commerciale",
        title: "Conditions Générales",
        description:
          "Conditions régissant nos devis, contrats de travaux, paiements par jalons et garanties structurelles.",
        breadcrumb: "Conditions",
      },
    },
    serviceDetail: {
      disciplineSuffix: "Discipline",
      backToServices: "Retour à tous les services",
      scopeHeading: "Portée Architecturale & Ingénierie",
      deliverablesHeading: "Prestations Incluses",
      timelineLabel: "Délai Typique",
      warrantyLabel: "Garantie",
      callPrefix: "Appeler",
      requestQuote: "Demander un Devis Forfaitaire",
      relatedHeading: "Services Complémentaires",
      overviewPrefix: "Exécuté par ALYASIN CONSTRUCTION LTD conformément aux normes UK Building Regulations.",
      guaranteeLabel: "Garantie Structurelle 10 Ans",
      timelineUnit: "Selon projet",
    },
    galleryUi: {
      showing: "Affichage de",
      of: "sur",
      photosLabel: "photographies de chantier vérifiées",
      loadMore: "Charger plus de photos",
      remaining: "restantes",
    },
    privacySections: [
      {
        heading: "1. Responsable du Traitement",
        body: "Ce site est exploité par ALYASIN CONSTRUCTION LTD (N° 17464761, enregistrée en Angleterre et au Pays de Galles, Mullacre Rd, Manchester M22 8DA, UK. E-Mail : Muhammedalyasin2@gmail.com).",
      },
      {
        heading: "2. Données Collectées",
        body: "Lorsque vous demandez un devis ou une visite, nous collectons votre nom, téléphone, code postal et description du projet uniquement pour établir votre estimation.",
      },
      {
        heading: "3. Base Légale & Conservation",
        body: "Vos données sont traitées à des fins précontractuelles et légales. Nous ne vendons jamais vos données à des tiers.",
      },
      {
        heading: "4. Vos Droits (UK GDPR)",
        body: "Vous pouvez demander l'accès, la rectification ou la suppression de vos données à tout moment via Muhammedalyasin2@gmail.com.",
      },
    ],
    termsSections: [
      {
        heading: "1. Statut de l'Entreprise",
        body: "Tous les travaux sont contractés avec ALYASIN CONSTRUCTION LTD (N° 17464761, Companies House Cardiff, Mullacre Rd, Manchester M22 8DA).",
      },
      {
        heading: "2. Devis & Périmètre des Travaux",
        body: "Les devis écrits sont valables 30 jours après visite technique. Toute modification demandée fait l'objet d'un avenant écrit préalable.",
      },
      {
        heading: "3. Paiements Échelonnés & Contrôle",
        body: "Les paiements suivent l'avancement vérifiable du chantier. Les inspections réglementaires Building Control sont coordonnées.",
      },
      {
        heading: "4. Garanties & Droit Applicable",
        body: "Les travaux structurels bénéficient de notre garantie écrite de 10 ans. Ces conditions sont régies par le droit d'Angleterre et du Pays de Galles.",
      },
    ],
  },
  ar: {
    homeLabel: "الرئيسية",
    mediaCategories: {
      All: "الكل",
      Extensions: "التوسعات",
      Roofing: "الأسقف",
      "Plastering & Interiors": "اللياسة والديكور الداخلي",
      "Bathrooms & Tiling": "الحمامات والبلاط",
      Commercial: "المشاريع التجارية",
      "Landscaping & Exterior": "الحدائق والواجهات",
    },
    pages: {
      about: {
        eyebrow: "شركة بريطانية مسجلة • رقم 17464761",
        title: "عن شركة ALYASIN CONSTRUCTION LTD",
        description:
          "شركة مقاولات وتجديد رائدة في مانشستر متخصصة في المتانة الإنشائية والتشطيبات الراقية وإدارة المشاريع بنظام تسليم المفتاح.",
        breadcrumb: "من نحن",
      },
      services: {
        eyebrow: "17 تخصصاً هندسياً",
        title: "خدمات البناء والتجديد السكني والتجاري",
        description:
          "يتم تنفيذ كل تخصص عبر فريقنا من الحرفيين المعتمدين والمهندسين الإنشائيين ومديري المشاريع ضمن عقد واحد بسعر ثابت.",
        breadcrumb: "خدماتنا",
      },
      projects: {
        eyebrow: "معرض الأعمال",
        title: "مشاريعنا السكنية والتجارية المميزة",
        description:
          "صور حقيقية من مواقع العمل وتحولات معمارية مكتملة في مانشستر الكبرى وتشيشير وشمال غرب إنجلترا.",
        breadcrumb: "المشاريع",
      },
      gallery: {
        eyebrow: "الأرشيف المرئي • 49 صورة حقيقية",
        title: "معرض الصور المعمارية ومواقع العمل",
        description:
          "صفّ الصور حسب التخصص، تصفح بلا حدود، وافتح أي صورة بملء الشاشة مع التكبير والتنقل عبر لوحة المفاتيح.",
        breadcrumb: "معرض الصور",
      },
      videos: {
        eyebrow: "مقاطع الموقع • 16 فيديو",
        title: "عرض فيديوهات مواقع البناء",
        description:
          "مرر فوق أي بطاقة للمعاينة الفورية أو انقر لفتح مشغل الفيديو بملء الشاشة.",
        breadcrumb: "الفيديوهات",
      },
      testimonials: {
        eyebrow: "سمعة وثقة العملاء",
        title: "ماذا يقول عملاؤنا",
        description:
          "نسبة رضا 99% في توسعات المنازل، التجديد الشامل، ترميم الأسقف، والتجهيزات التجارية.",
        breadcrumb: "آراء العملاء",
      },
      faq: {
        eyebrow: "إرشادات فنية وتجارية",
        title: "الأسئلة الشائعة",
        description:
          "إجابات واضحة حول أنظمة البناء البريطانية، الضمانات الإنشائية، الأسعار الثابتة، وآلية العمل.",
        breadcrumb: "الأسئلة الشائعة",
      },
      contact: {
        eyebrow: "مانشستر M22 8DA • ALYASIN",
        title: "احجز معاينة معمارية في الموقع",
        description:
          "تحدث مباشرة مع مدير المشاريع أو أرسل تفاصيل مشروعك للحصول على عرض سعر مفصل وثابت خلال 48 ساعة.",
        breadcrumb: "اتصل بنا",
      },
      privacy: {
        eyebrow: "الامتثال القانوني و UK GDPR",
        title: "سياسة الخصوصية",
        description:
          "كيف تقوم شركة ALYASIN CONSTRUCTION LTD بجمع بياناتك الشخصية وحمايتها وفق قانون حماية البيانات البريطاني.",
        breadcrumb: "سياسة الخصوصية",
      },
      terms: {
        eyebrow: "الحوكمة التجارية",
        title: "الشروط والأحكام",
        description:
          "الشروط المنظمة لعروض الأسعار وعقود البناء والدفعات المرحلية والضمانات الإنشائية.",
        breadcrumb: "الشروط والأحكام",
      },
    },
    serviceDetail: {
      disciplineSuffix: "تخصص",
      backToServices: "العودة إلى جميع الخدمات",
      scopeHeading: "النطاق المعماري والنظرة الهندسية",
      deliverablesHeading: "ما تشمله الخدمة",
      timelineLabel: "المدة المتوقعة",
      warrantyLabel: "الضمان",
      callPrefix: "اتصل على",
      requestQuote: "اطلب عرض سعر ثابت",
      relatedHeading: "خدمات مكملة",
      overviewPrefix: "تُنفذ بواسطة ALYASIN CONSTRUCTION LTD وفق أنظمة البناء البريطانية.",
      guaranteeLabel: "ضمان إنشائي 10 سنوات",
      timelineUnit: "حسب المشروع",
    },
    galleryUi: {
      showing: "عرض",
      of: "من أصل",
      photosLabel: "صورة موثقة من الموقع",
      loadMore: "تحميل المزيد من الصور",
      remaining: "متبقية",
    },
    privacySections: [
      {
        heading: "1. بيانات مسؤول معالجة البيانات",
        body: "يُدار هذا الموقع بواسطة شركة ALYASIN CONSTRUCTION LTD، شركة محدودة مسجلة في إنجلترا وويلز برقم 17464761، ومقرها المسجل في Mullacre Rd, Manchester M22 8DA, United Kingdom. البريد: Muhammedalyasin2@gmail.com.",
      },
      {
        heading: "2. المعلومات التي نجمعها",
        body: "عند طلب معاينة أو عرض سعر، نجمع الاسم ورقم الهاتف والرمز البريدي ووصف المشروع فقط لغرض إعداد التقديرات وتنفيذ الأعمال المتعاقد عليها.",
      },
      {
        heading: "3. الأساس القانوني والاحتفاظ بالبيانات",
        body: "نعالج البيانات بناءً على المصلحة المشروعة والخطوات التعاقدية، ولا نبيع بياناتك لأي طرف ثالث مطلقاً.",
      },
      {
        heading: "4. حقوقك بموجب UK GDPR",
        body: "يحق لك طلب الاطلاع على بياناتك أو تعديلها أو حذفها في أي وقت عبر البريد الإلكتروني Muhammedalyasin2@gmail.com.",
      },
    ],
    termsSections: [
      {
        heading: "1. الوضع القانوني للشركة",
        body: "تُبرم جميع العقود مع شركة ALYASIN CONSTRUCTION LTD (رقم الشركة 17464761، المسجلة في سجل الشركات بكارديف، والمقر الرئيسي Mullacre Rd, Manchester M22 8DA).",
      },
      {
        heading: "2. عروض الأسعار ونطاق العمل",
        body: "تسري عروض الأسعار المكتوبة لمدة 30 يوماً وتستند إلى معاينة ميدانية. أي تعديلات إضافية تُسعّر وتُعتمد كتابياً قبل التنفيذ.",
      },
      {
        heading: "3. الدفعات المرحلية ومراقبة البناء",
        body: "تتم الدفعات بشفافية وفق مراحل الإنجاز الفعلية في الموقع مع تنسيق فحوصات Building Control عند الاقتضاء.",
      },
      {
        heading: "4. الضمانات والقانون الحاكم",
        body: "تشمل الأعمال الإنشائية ضماناً خطياً لمدة 10 سنوات. وتخضع هذه الشروط لقوانين إنجلترا وويلز.",
      },
    ],
  },
};
