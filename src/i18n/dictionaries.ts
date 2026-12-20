export type Locale = "en" | "de" | "fr" | "ar";

export const LOCALE_LABELS: Record<
  Locale,
  { code: string; name: string; htmlLang: string; dir: "ltr" | "rtl" }
> = {
  en: { code: "EN", name: "English", htmlLang: "en-GB", dir: "ltr" },
  de: { code: "DE", name: "Deutsch", htmlLang: "de", dir: "ltr" },
  fr: { code: "FR", name: "Français", htmlLang: "fr", dir: "ltr" },
  ar: { code: "AR", name: "العربية", htmlLang: "ar", dir: "rtl" },
};

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    gallery: string;
    videos: string;
    reviews: string;
    contact: string;
    getQuote: string;
    callPrefix: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    disciplinesLine: string;
    scrollLabel: string;
  };
  stats: [string, string, string, string];
  about: {
    eyebrow: string;
    headline: string;
    lead: string;
    body: string;
    missionLabel: string;
    mission: string;
    visionLabel: string;
    vision: string;
    warrantyBadge: string;
    complianceBadge: string;
    cta: string;
    cardEyebrow: string;
    cardTitle: string;
    regLabel: string;
    regSub: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    viewAll: string;
    explore: string;
    categories: {
      All: string;
      Residential: string;
      Structural: string;
      Interior: string;
      Exterior: string;
      Commercial: string;
    };
    items: Record<string, { title: string; shortDescription: string }>;
  };
  why: {
    eyebrow: string;
    heading: string;
    pillarLabel: string;
    items: Array<{ title: string; description: string }>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    openGallery: string;
    closeHint: string;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    before: string;
    after: string;
  };
  videos: {
    eyebrow: string;
    heading: string;
    watchAll: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    items: Array<{ title: string; duration: string; description: string }>;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: Array<{ question: string; answer: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    telLabel: string;
    officeLabel: string;
    hoursLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabel: string;
    postcodeLabel: string;
    serviceLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    submitAnother: string;
  };
  footer: {
    ctaEyebrow: string;
    ctaHeading: string;
    ctaBody: string;
    requestSurvey: string;
    brandSummary: string;
    registeredIn: string;
    coreServices: string;
    explore: string;
    headquarters: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      gallery: "Gallery",
      videos: "Videos",
      reviews: "Reviews",
      contact: "Contact",
      getQuote: "Get Quote",
      callPrefix: "Call",
    },
    hero: {
      badge: "MANCHESTER M22 8DA • UK CO. NO. 17464761",
      titleStart: "Architectural ",
      titleHighlight: "Renovation",
      titleEnd: " & Bespoke Construction.",
      subtitle:
        "ALYASIN CONSTRUCTION LTD delivers luxury residential refurbishments, structural house extensions, loft conversions, roofing, and commercial fit-outs across Greater Manchester and Cheshire.",
      ctaPrimary: "Book Free Site Survey",
      ctaSecondary: "Explore Portfolio",
      disciplinesLine: "Residential • Structural • Commercial",
      scrollLabel: "Scroll to explore",
    },
    stats: [
      "Projects Completed",
      "Years Combined Craft",
      "Client Satisfaction",
      "Specialist Trades",
    ],
    about: {
      eyebrow: "About ALYASIN",
      headline: "Precision Engineering Meets Architectural Craftsmanship.",
      lead: "ALYASIN CONSTRUCTION LTD is a premier Manchester-based residential and commercial construction practice delivering structural integrity, refined finishes, and turnkey project management across Greater Manchester and the North West.",
      body: "Incorporated under the Companies Act 2006 (Company No. 17464761), our practice unites master tradespeople, structural engineers, and interior finishing specialists under one accountable roof.",
      missionLabel: "Our Mission",
      mission:
        "To transform residential and commercial properties across the UK through transparent engineering, uncompromising material quality, and architectural finishes built to endure for decades.",
      visionLabel: "Our Vision",
      vision:
        "To set the benchmark for luxury property refurbishment and structural construction in the North West—where every client experiences clarity, craftsmanship, and zero-compromise delivery.",
      warrantyBadge: "10-Year Structural Warranty",
      complianceBadge: "UK Building Regulations Compliant",
      cta: "Read Company Profile",
      cardEyebrow: "Turnkey Execution",
      cardTitle: "Cheshire Contemporary Extension",
      regLabel: "Companies House",
      regSub: "England & Wales Registered",
    },
    services: {
      eyebrow: "17 Specialist Disciplines",
      heading: "Architectural & Construction Services",
      viewAll: "View All 17 Specialist Services",
      explore: "Explore Service",
      categories: {
        All: "All",
        Residential: "Residential",
        Structural: "Structural",
        Interior: "Interior",
        Exterior: "Exterior",
        Commercial: "Commercial",
      },
      items: {
        "complete-house-renovations": {
          title: "Complete House Renovations",
          shortDescription:
            "Full back-to-brick residential transformations across Greater Manchester—from structural strip-out to luxury handover.",
        },
        "property-refurbishment": {
          title: "Property Refurbishment",
          shortDescription:
            "High-ROI residential and HMO refurbishments engineered for homeowners, landlords, and property investors.",
        },
        "kitchen-renovation": {
          title: "Kitchen Renovation",
          shortDescription:
            "Open-plan architectural kitchens with structural wall removals, island services, lighting, and precision installation.",
        },
        "bathroom-renovation": {
          title: "Bathroom Renovation",
          shortDescription:
            "Spa-inspired bathrooms and wetrooms with waterproof tanking, concealed cisterns, and rectified porcelain.",
        },
        "loft-conversions": {
          title: "Loft Conversions",
          shortDescription:
            "Dormer, hip-to-gable, and Velux loft conversions creating sunlit master suites and home offices.",
        },
        "house-extensions": {
          title: "House Extensions",
          shortDescription:
            "Single and two-storey rear and side extensions with roof lanterns, bi-fold glazing, and insulated cavity walls.",
        },
        "interior-design": {
          title: "Interior Design",
          shortDescription:
            "Architectural interior concepts, bespoke media walls, lighting schemes, and curated material palettes.",
        },
        flooring: {
          title: "Flooring",
          shortDescription:
            "Laser-leveled subfloors, herringbone engineered oak, luxury vinyl tile, and large-format porcelain.",
        },
        "painting-and-decorating": {
          title: "Painting & Decorating",
          shortDescription:
            "Dust-extracted preparation, airless spray finishes, architectural wallcoverings, and durable exterior coatings.",
        },
        plastering: {
          title: "Plastering",
          shortDescription:
            "Glass-smooth multi-coat gypsum skimming, drylining, dot-and-dab, and K-Rend exterior rendering.",
        },
        tiling: {
          title: "Tiling",
          shortDescription:
            "Precision wall and floor tiling in porcelain, marble, ceramic, and mosaic with mitred edges.",
        },
        roofing: {
          title: "Roofing",
          shortDescription:
            "Complete re-roofs, natural slate & tile pitched roofs, warm flat roofs, and Code 4 lead flashing.",
        },
        landscaping: {
          title: "Landscaping",
          shortDescription:
            "Architectural porcelain patios, rendered retaining walls, garden pathways, and structural groundworks.",
        },
        "commercial-shop-renovation": {
          title: "Commercial Shop Renovation",
          shortDescription:
            "High-impact retail storefronts, hospitality interiors, and rapid commercial turnarounds across the North West.",
        },
        "office-fit-out": {
          title: "Office Fit-Out",
          shortDescription:
            "Cat A & Cat B office fit-outs featuring acoustic metal-stud partitions, glass meeting rooms, and MEP.",
        },
        "building-maintenance": {
          title: "Building Maintenance",
          shortDescription:
            "Planned preventative maintenance, reactive structural repairs, roofing, and damp remediation.",
        },
        "construction-services": {
          title: "Construction Services",
          shortDescription:
            "Groundworks, foundations, structural steel RSJs, masonry, and turnkey general contracting.",
        },
      },
    },
    why: {
      eyebrow: "The Alyasin Standard",
      heading: "Why Discerning Homeowners & Developers Choose Us",
      pillarLabel: "PILLAR",
      items: [
        {
          title: "Companies House Registered & Insured",
          description:
            "Fully registered UK Private Limited Company (No. 17464761) with comprehensive public liability and structural workmanship cover.",
        },
        {
          title: "10-Year Structural Guarantee",
          description:
            "Every extension, RSJ steel installation, roofing system, and masonry build is backed by our written structural quality guarantee.",
        },
        {
          title: "Building Control & UK Standards",
          description:
            "Full compliance with UK Building Regulations, Part L thermal efficiency, PIR insulation standards, and certified electrical/plumbing sign-off.",
        },
        {
          title: "Fixed-Price Transparent Quotations",
          description:
            "Itemised bills of quantities with milestone-based stage payments and zero hidden variations.",
        },
        {
          title: "Dedicated Site Supervision",
          description:
            "A single point of contact overseeing structural steelwork, first-fix MEP, drylining, plastering, and final luxury commissioning.",
        },
        {
          title: "Modern Plant & Precision Tooling",
          description:
            "Laser-leveled screeds, dust-extracted sanding, Acrow-propped structural shoring, and architectural-grade finishing tools.",
        },
      ],
    },
    projects: {
      eyebrow: "Selected Portfolio",
      heading: "Featured UK Projects",
      openGallery: "Open Full 49-Photo Masonry Gallery",
      closeHint: "Click anywhere to close",
    },
    beforeAfter: {
      eyebrow: "Real Site Transformations",
      heading: "Interactive Before & After",
      subtitle:
        "Drag the architectural divider across our genuine Manchester & Cheshire site photographs to inspect structural framing versus finished luxury execution.",
      before: "Before",
      after: "After",
    },
    videos: {
      eyebrow: "Live Site Cinema • 16 Reels",
      heading: "Construction in Motion",
      watchAll: "Watch All 16 Site Videos",
    },
    process: {
      eyebrow: "Structured Methodology",
      heading: "From Survey to Handover",
      items: [
        {
          title: "Site Survey & Consultation",
          duration: "Week 1",
          description:
            "On-site structural assessment at your Manchester or North West property, laser measurements, and feasibility review.",
        },
        {
          title: "Architectural Design & Engineering",
          duration: "Weeks 2–3",
          description:
            "Structural calculations, RSJ beam specifications, Building Control submissions, and itemised fixed-price schedule.",
        },
        {
          title: "Strip-Out & Structural Works",
          duration: "Weeks 4–7",
          description:
            "Foundations, drainage, cavity blockwork, steelwork installation, breathable roofing, and weather-tight shell completion.",
        },
        {
          title: "First Fix, Insulation & Plastering",
          duration: "Weeks 8–10",
          description:
            "Certified electrical & plumbing first fix, PIR thermal boarding, acoustic studwork, and glass-smooth multi-coat skim plastering.",
        },
        {
          title: "Luxury Second Fix & Commissioning",
          duration: "Weeks 11–12",
          description:
            "Porcelain tiling, bespoke joinery, architectural lighting, exterior rendering, snagging inspection, and formal handover.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Client Endorsements",
      heading: "Trusted Across Greater Manchester",
    },
    faq: {
      eyebrow: "Client Guidance",
      heading: "Frequently Asked Questions",
      items: [
        {
          question: "Which areas of the UK does ALYASIN CONSTRUCTION LTD cover?",
          answer:
            "Based at Mullacre Rd, Manchester M22 8DA, we serve all of Greater Manchester—including Didsbury, Wythenshawe, Sale, Altrincham, Stockport, Trafford, and Salford—as well as Cheshire and wider North West England.",
        },
        {
          question: "Are you a registered and insured UK construction company?",
          answer:
            "Yes. ALYASIN CONSTRUCTION LTD is incorporated in England and Wales (Companies House No. 17464761) and carries full public liability insurance, employer's liability cover, and a 10-year structural workmanship guarantee.",
        },
        {
          question: "Do you handle structural steelwork (RSJs) and Building Control sign-off?",
          answer:
            "Yes. We coordinate with structural engineers for load-bearing wall removals, RSJ beam installations, Acrow propping, foundations, and Building Control inspections at every statutory stage.",
        },
        {
          question: "Can you manage a complete house renovation from strip-out to final decoration?",
          answer:
            "Absolutely. We provide true turnkey delivery—covering demolition, structural masonry, roofing, plumbing, electrics, plastering, tiling, kitchens, bathrooms, joinery, and landscaping under one contract.",
        },
        {
          question: "How do I request a site visit and quotation?",
          answer:
            "Message us directly via WhatsApp or submit the project enquiry form on our Contact page. We arrange on-site surveys within 48 hours across Greater Manchester.",
        },
      ],
    },
    contact: {
      eyebrow: "Direct Consultation",
      heading: "Discuss Your Project",
      intro:
        "Speak directly with ALYASIN CONSTRUCTION LTD for residential extensions, full house renovations, roofing, or commercial fit-outs across Manchester and Cheshire.",
      telLabel: "Direct Telephone",
      officeLabel: "Registered Office",
      hoursLabel: "Operating Hours",
      formTitle: "Request a Fixed-Price Quotation",
      formSubtitle:
        "Free on-site architectural assessment across Greater Manchester & Cheshire.",
      nameLabel: "Full Name *",
      phoneLabel: "Phone Number *",
      postcodeLabel: "Property Postcode *",
      serviceLabel: "Primary Service *",
      detailsLabel: "Project Scope & Timeline",
      detailsPlaceholder:
        "Describe your renovation, extension, loft conversion, or commercial fit-out requirements...",
      submitBtn: "Request Free Site Survey & Quote",
      successTitle: "Survey Request Received",
      successBody:
        "Thank you. Our Manchester project director will contact you within 24 hours to confirm your on-site survey.",
      submitAnother: "Submit Another Enquiry",
    },
    footer: {
      ctaEyebrow: "Start Your Project • Greater Manchester & Cheshire",
      ctaHeading: "Ready to Build Something Extraordinary?",
      ctaBody:
        "Book an on-site architectural & structural survey within 48 hours. Fixed-price itemised quotations backed by our 10-year structural guarantee.",
      requestSurvey: "Request Survey",
      brandSummary:
        "Residential & Commercial Property Renovation, Structural Extensions, Loft Conversions, Roofing, and Turnkey Refurbishment across Manchester & North West UK.",
      registeredIn: "Registered in England and Wales",
      coreServices: "Core Services",
      explore: "Explore",
      headquarters: "Headquarters",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      rights: "All rights reserved.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      services: "Leistungen",
      projects: "Projekte",
      gallery: "Galerie",
      videos: "Videos",
      reviews: "Bewertungen",
      contact: "Kontakt",
      getQuote: "Angebot",
      callPrefix: "Anrufen",
    },
    hero: {
      badge: "MANCHESTER M22 8DA • UK FIRMEN-NR. 17464761",
      titleStart: "Architektonische ",
      titleHighlight: "Sanierung",
      titleEnd: " & Maßgeschneiderter Bau.",
      subtitle:
        "ALYASIN CONSTRUCTION LTD realisiert luxuriöse Kernsanierungen, Anbauten, Dachgeschossausbauten, Dacharbeiten und Gewerbeausbauten in Greater Manchester und Cheshire.",
      ctaPrimary: "Kostenlose Besichtigung",
      ctaSecondary: "Portfolio entdecken",
      disciplinesLine: "Wohnbau • Rohbau & Statik • Gewerbebau",
      scrollLabel: "Nach unten scrollen",
    },
    stats: [
      "Abgeschlossene Projekte",
      "Jahre Erfahrung",
      "Kundenzufriedenheit",
      "Facharbeiter & Meister",
    ],
    about: {
      eyebrow: "Über ALYASIN",
      headline: "Präzisionsingenieurwesen trifft Baukunst.",
      lead: "ALYASIN CONSTRUCTION LTD ist ein führendes Bau- und Sanierungsunternehmen in Manchester für statische Bauqualität, edle Oberflächen und schlüsselfertige Projektsteuerung im Nordwesten Englands.",
      body: "Eingetragen nach dem UK Companies Act 2006 (Nr. 17464761) vereint unser Unternehmen Meisterbetriebe, Statiker und Ausbauspezialisten unter einem Dach.",
      missionLabel: "Unsere Mission",
      mission:
        "Wohn- und Gewerbeimmobilien in Großbritannien durch transparente Ingenieurskunst, kompromisslose Materialqualität und langlebige Architektur zu veredeln.",
      visionLabel: "Unsere Vision",
      vision:
        "Den Maßstab für luxuriöse Immobiliensanierung und konstruktiven Bau im Nordwesten zu setzen – mit voller Klarheit, Handwerkskunst und Termintreue.",
      warrantyBadge: "10 Jahre Strukturgarantie",
      complianceBadge: "Konform mit UK-Bauvorschriften",
      cta: "Firmenprofil ansehen",
      cardEyebrow: "Schlüsselfertige Ausführung",
      cardTitle: "Moderner Anbau in Cheshire",
      regLabel: "Companies House",
      regSub: "Registriert in England & Wales",
    },
    services: {
      eyebrow: "17 Fachdisziplinen",
      heading: "Architektur- & Bauleistungen",
      viewAll: "Alle 17 Fachleistungen ansehen",
      explore: "Details ansehen",
      categories: {
        All: "Alle",
        Residential: "Wohnbau",
        Structural: "Statik & Rohbau",
        Interior: "Innenausbau",
        Exterior: "Außenbereich",
        Commercial: "Gewerbe",
      },
      items: {
        "complete-house-renovations": {
          title: "Komplette Haussanierung",
          shortDescription:
            "Vollständige Kernsanierung bis auf das Mauerwerk – vom Rückbau bis zur schlüsselfertigen Übergabe.",
        },
        "property-refurbishment": {
          title: "Immobilienmodernisierung",
          shortDescription:
            "Wertsteigernde Wohnungs- und Objektmodernisierungen für Eigentümer und Kapitalanleger.",
        },
        "kitchen-renovation": {
          title: "Küchensanierung",
          shortDescription:
            "Offene Designküchen inklusive Wanddurchbrüchen mit Stahlträgern, Beleuchtung und Montage.",
        },
        "bathroom-renovation": {
          title: "Badsanierung",
          shortDescription:
            "Wellness-Bäder und bodengleiche Duschen mit Abdichtung, Unterputztechnik und Großformat-Feinsteinzeug.",
        },
        "loft-conversions": {
          title: "Dachgeschossausbau",
          shortDescription:
            "Dachgauben und Dachausbauten mit Velux-Fenstern für lichtdurchflutete Suiten und Büros.",
        },
        "house-extensions": {
          title: "Hausanbauten",
          shortDescription:
            "Ein- und zweigeschossige Anbauten mit Dachoberlichtern, Faltschiebetüren und Wärmedämmung.",
        },
        "interior-design": {
          title: "Innenarchitektur",
          shortDescription:
            "Maßgefertigte Medienwände, Lichtkonzepte und abgestimmte Material- und Farbwelten.",
        },
        flooring: {
          title: "Bodenbeläge",
          shortDescription:
            "Lasernivellierte Estriche, Fischgrät-Parkett, Designböden und großformatiges Feinsteinzeug.",
        },
        "painting-and-decorating": {
          title: "Maler- & Lackierarbeiten",
          shortDescription:
            "Staubfreie Vorbereitung, Airless-Spritzlackierung und langlebige Fassadenbeschichtungen.",
        },
        plastering: {
          title: "Putz- & Trockenbau",
          shortDescription:
            "Spiegelglatte Gipsputze, Trockenbauwände und atmungsaktiver Silikon-Außenputz.",
        },
        tiling: {
          title: "Fliesenarbeiten",
          shortDescription:
            "Präzise Verlegung von Feinsteinzeug, Marmor und Mosaik inklusive Gehrungsschnitten.",
        },
        roofing: {
          title: "Dachdeckerarbeiten",
          shortDescription:
            "Komplette Neueindeckungen, Naturschiefer, Flachdächer und fachgerechte Bleianschlüsse.",
        },
        landscaping: {
          title: "Garten- & Landschaftsbau",
          shortDescription:
            "Terrassen aus Feinsteinzeug, verputzte Stützmauern, Gartenwege und Erdarbeiten.",
        },
        "commercial-shop-renovation": {
          title: "Ladenbau & Gewerbesanierung",
          shortDescription:
            "Hochwertige Ladenlokale, Gastronomieflächen und schnelle Umbauten im Gewerbebereich.",
        },
        "office-fit-out": {
          title: "Büroausbau",
          shortDescription:
            "Akustische Trennwandsysteme, Glastrennwände, Systemdecken und technische Gebäudeausrüstung.",
        },
        "building-maintenance": {
          title: "Gebäudewartung",
          shortDescription:
            "Planmäßige Instandhaltung, Dachreparaturen, Maurerarbeiten und Feuchtigkeitssanierung.",
        },
        "construction-services": {
          title: "Allgemeine Bauleistungen",
          shortDescription:
            "Fundamente, Entwässerung, Stahlträger-Montage, Mauerwerk und Generalunternehmung.",
        },
      },
    },
    why: {
      eyebrow: "Der Alyasin Standard",
      heading: "Warum Bauherren & Investoren uns wählen",
      pillarLabel: "SÄULE",
      items: [
        {
          title: "Registriert & Vollversichert (UK)",
          description:
            "Eingetragene britische Kapitalgesellschaft (Nr. 17464761) mit umfassender Betriebs- und Bauhaftpflichtversicherung.",
        },
        {
          title: "10 Jahre Strukturgarantie",
          description:
            "Jeder Anbau, Stahlträgereinbau, jedes Dachsystem und Mauerwerk ist durch unsere schriftliche Garantie abgesichert.",
        },
        {
          title: "Bauaufsicht & UK-Normen",
          description:
            "Volle Einhaltung der britischen Bauvorschriften, Wärmeschutzstandards und zertifizierter Abnahmen.",
        },
        {
          title: "Transparente Festpreisangebote",
          description:
            "Detaillierte Leistungsverzeichnisse mit meilensteinbasierten Abschlagszahlungen ohne versteckte Kosten.",
        },
        {
          title: "Feste Bauleitung vor Ort",
          description:
            "Ein zentraler Ansprechpartner koordiniert Stahlbau, Haustechnik, Putz und Feinmontage.",
        },
        {
          title: "Moderne Technik & Präzision",
          description:
            "Lasernivellierung, staubfreie Schleifsysteme, Schwerlaststützen und präzise Ausbauwerkzeuge.",
        },
      ],
    },
    projects: {
      eyebrow: "Ausgewähltes Portfolio",
      heading: "Referenzprojekte in Großbritannien",
      openGallery: "Alle 49 Baustellenfotos ansehen",
      closeHint: "Zum Schließen beliebig klicken",
    },
    beforeAfter: {
      eyebrow: "Echte Baufortschritte",
      heading: "Interaktiver Vorher-Nachher-Vergleich",
      subtitle:
        "Ziehen Sie den Regler über unsere echten Baustellenfotos aus Manchester und Cheshire, um Rohbau und fertiges Ergebnis zu vergleichen.",
      before: "Vorher",
      after: "Nachher",
    },
    videos: {
      eyebrow: "Baustellen-Kino • 16 Videos",
      heading: "Bauen in Bewegung",
      watchAll: "Alle 16 Baustellenvideos ansehen",
    },
    process: {
      eyebrow: "Strukturierte Methodik",
      heading: "Von der Besichtigung bis zur Übergabe",
      items: [
        {
          title: "Besichtigung & Beratung",
          duration: "Woche 1",
          description:
            "Vor-Ort-Aufmaß mit Lasertechnik und statische Ersteinschätzung in Manchester und Umgebung.",
        },
        {
          title: "Entwurf & Tragwerksplanung",
          duration: "Wochen 2–3",
          description:
            "Statische Berechnungen, Stahlträgerplanung, Bauanträge und verbindliches Festpreisangebot.",
        },
        {
          title: "Rückbau & Rohbau",
          duration: "Wochen 4–7",
          description:
            "Fundamente, Entwässerung, Mauerwerk, Stahlbau, Dachabdichtung und wetterfester Rohbau.",
        },
        {
          title: "Rohinstallation, Dämmung & Putz",
          duration: "Wochen 8–10",
          description:
            "Elektro- und Sanitär-Rohinstallation, PIR-Wärmedämmung, Trockenbau und glatter Feinputz.",
        },
        {
          title: "Edler Innenausbau & Übergabe",
          duration: "Wochen 11–12",
          description:
            "Feinsteinzeug, Tischlerarbeiten, Lichtdesign, Außenputz, Abnahme und Schlüsselübergabe.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Kundenstimmen",
      heading: "Vertrauen in ganz Greater Manchester",
    },
    faq: {
      eyebrow: "Kundeninformationen",
      heading: "Häufig gestellte Fragen",
      items: [
        {
          question: "In welchen Regionen ist ALYASIN CONSTRUCTION LTD tätig?",
          answer:
            "Mit Sitz in der Mullacre Rd, Manchester M22 8DA betreuen wir ganz Greater Manchester (Didsbury, Wythenshawe, Sale, Altrincham, Stockport, Trafford) sowie Cheshire und den Nordwesten Englands.",
        },
        {
          question: "Sind Sie ein registriertes und versichertes Bauunternehmen?",
          answer:
            "Ja. ALYASIN CONSTRUCTION LTD ist im Handelsregister für England und Wales eingetragen (Nr. 17464761) und verfügt über vollen Versicherungsschutz sowie 10 Jahre Strukturgarantie.",
        },
        {
          question: "Übernehmen Sie Stahlträger-Einbauten (RSJ) und behördliche Abnahmen?",
          answer:
            "Ja. Wir arbeiten eng mit Statikern zusammen und koordinieren Wanddurchbrüche, Stahlträger, Fundamente und alle Building-Control-Abnahmen.",
        },
        {
          question: "Bieten Sie komplette Haussanierungen aus einer Hand an?",
          answer:
            "Selbstverständlich. Wir liefern schlüsselfertig – von Abriss und Rohbau über Dach, Elektro, Sanitär, Putz und Fliesen bis hin zu Küche und Bad.",
        },
        {
          question: "Wie vereinbare ich eine Besichtigung und ein Angebot?",
          answer:
            "Schreiben Sie uns direkt per WhatsApp oder nutzen Sie das Kontaktformular. Vor-Ort-Termine erfolgen innerhalb von 48 Stunden.",
        },
      ],
    },
    contact: {
      eyebrow: "Direkte Beratung",
      heading: "Projekt besprechen",
      intro:
        "Sprechen Sie direkt mit ALYASIN CONSTRUCTION LTD über Anbauten, Kernsanierungen, Dacharbeiten oder Gewerbeausbauten in Manchester und Cheshire.",
      telLabel: "Direktwahl",
      officeLabel: "Firmensitz",
      hoursLabel: "Öffnungszeiten",
      formTitle: "Festpreisangebot anfordern",
      formSubtitle: "Kostenlose Vor-Ort-Besichtigung in Greater Manchester & Cheshire.",
      nameLabel: "Vollständiger Name *",
      phoneLabel: "Telefonnummer *",
      postcodeLabel: "Postleitzahl *",
      serviceLabel: "Gewünschte Leistung *",
      detailsLabel: "Projektumfang & Zeitplan",
      detailsPlaceholder:
        "Beschreiben Sie Ihre geplante Sanierung, Ihren Anbau oder Gewerbeausbau...",
      submitBtn: "Kostenlose Besichtigung anfragen",
      successTitle: "Anfrage erfolgreich gesendet",
      successBody:
        "Vielen Dank. Unser Projektleiter in Manchester meldet sich innerhalb von 24 Stunden zur Terminbestätigung.",
      submitAnother: "Weitere Anfrage senden",
    },
    footer: {
      ctaEyebrow: "Projekt starten • Greater Manchester & Cheshire",
      ctaHeading: "Bereit für ein außergewöhnliches Bauprojekt?",
      ctaBody:
        "Vereinbaren Sie innerhalb von 48 Stunden eine Vor-Ort-Besichtigung. Transparente Festpreise mit 10 Jahren Strukturgarantie.",
      requestSurvey: "Besichtigung anfragen",
      brandSummary:
        "Wohn- und Gewerbesanierung, Hausanbauten, Dachausbauten, Dacharbeiten und schlüsselfertiger Ausbau in Manchester.",
      registeredIn: "Registriert in England und Wales",
      coreServices: "Kernleistungen",
      explore: "Entdecken",
      headquarters: "Hauptsitz",
      privacy: "Datenschutz",
      terms: "AGB",
      rights: "Alle Rechte vorbehalten.",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      projects: "Projets",
      gallery: "Galerie",
      videos: "Vidéos",
      reviews: "Avis",
      contact: "Contact",
      getQuote: "Devis",
      callPrefix: "Appeler",
    },
    hero: {
      badge: "MANCHESTER M22 8DA • ENREGISTRÉE UK N° 17464761",
      titleStart: "Rénovation ",
      titleHighlight: "Architecturale",
      titleEnd: " & Construction Sur Mesure.",
      subtitle:
        "ALYASIN CONSTRUCTION LTD réalise des rénovations résidentielles haut de gamme, extensions de maison, aménagements de combles, toitures et agencements commerciaux à Manchester et dans le Cheshire.",
      ctaPrimary: "Visite Technique Gratuite",
      ctaSecondary: "Voir le Portfolio",
      disciplinesLine: "Résidentiel • Structure • Commercial",
      scrollLabel: "Défiler pour découvrir",
    },
    stats: [
      "Projets Réalisés",
      "Années d'Expertise",
      "Satisfaction Client",
      "Artisans Spécialisés",
    ],
    about: {
      eyebrow: "À propos d'ALYASIN",
      headline: "L'Ingénierie de Précision Rencontre l'Artisanat.",
      lead: "ALYASIN CONSTRUCTION LTD est une entreprise générale du bâtiment basée à Manchester, reconnue pour sa rigueur structurelle, ses finitions d'exception et sa gestion clé en main dans le Nord-Ouest de l'Angleterre.",
      body: "Immatriculée sous le Companies Act 2006 (N° 17464761), notre société réunit maîtres artisans, ingénieurs structure et spécialistes des finitions intérieures sous une direction unique.",
      missionLabel: "Notre Mission",
      mission:
        "Transformer les biens résidentiels et commerciaux au Royaume-Uni grâce à une ingénierie transparente, des matériaux irréprochables et des finitions architecturales durables.",
      visionLabel: "Notre Vision",
      vision:
        "Établir la référence en rénovation de luxe et construction structurelle dans le Nord-Ouest—avec clarté, savoir-faire et livraison sans compromis.",
      warrantyBadge: "Garantie Structurelle 10 Ans",
      complianceBadge: "Conforme aux Normes UK",
      cta: "Découvrir l'Entreprise",
      cardEyebrow: "Réalisation Clé en Main",
      cardTitle: "Extension Contemporaine Cheshire",
      regLabel: "Companies House",
      regSub: "Enregistrée en Angleterre & Pays de Galles",
    },
    services: {
      eyebrow: "17 Disciplines Spécialisées",
      heading: "Services d'Architecture & Construction",
      viewAll: "Voir les 17 Services Spécialisés",
      explore: "Découvrir",
      categories: {
        All: "Tous",
        Residential: "Résidentiel",
        Structural: "Structure",
        Interior: "Intérieur",
        Exterior: "Extérieur",
        Commercial: "Commercial",
      },
      items: {
        "complete-house-renovations": {
          title: "Rénovation Complète de Maison",
          shortDescription:
            "Réhabilitation intégrale jusqu'à la brique, du curage structurel jusqu'à la remise des clés.",
        },
        "property-refurbishment": {
          title: "Réhabilitation Immobilière",
          shortDescription:
            "Rénovations à forte valeur ajoutée pour propriétaires, bailleurs et investisseurs.",
        },
        "kitchen-renovation": {
          title: "Rénovation de Cuisine",
          shortDescription:
            "Cuisines ouvertes avec ouverture de murs porteurs (poutres RSJ), îlots, éclairage et pose.",
        },
        "bathroom-renovation": {
          title: "Rénovation de Salle de Bain",
          shortDescription:
            "Salles de bain spa et douches à l'italienne avec étanchéité, bâti-supports et grès cérame.",
        },
        "loft-conversions": {
          title: "Aménagement de Combles",
          shortDescription:
            "Lucarnes, rehaussements et fenêtres de toit Velux créant suites parentales et bureaux lumineux.",
        },
        "house-extensions": {
          title: "Extensions de Maison",
          shortDescription:
            "Extensions de plain-pied ou à étage avec verrières de toit, baies vitrées et isolation renforcée.",
        },
        "interior-design": {
          title: "Architecture d'Intérieur",
          shortDescription:
            "Murs média sur mesure avec cheminée intégrée, scénarios lumineux et palettes de matériaux.",
        },
        flooring: {
          title: "Revêtements de Sol",
          shortDescription:
            "Ragréage laser, parquet chêne bâton rompu, dalles LVT et grès cérame grand format.",
        },
        "painting-and-decorating": {
          title: "Peinture & Décoration",
          shortDescription:
            "Préparation sans poussière, laquage au pistolet airless et revêtements de façade durables.",
        },
        plastering: {
          title: "Plâtrerie & Enduits",
          shortDescription:
            "Enduit de lissage miroir multi-couches, cloisons sèches et ravalement silicone K-Rend.",
        },
        tiling: {
          title: "Carrelage & Faïence",
          shortDescription:
            "Pose de précision en porcelaine, marbre et mosaïque avec coupes d'onglet.",
        },
        roofing: {
          title: "Couverture & Toiture",
          shortDescription:
            "Réfection complète, ardoise naturelle, toits plats isolés et zinguerie au plomb Code 4.",
        },
        landscaping: {
          title: "Aménagement Paysager",
          shortDescription:
            "Terrasses en grès cérame, murs de soutènement enduits, allées et terrassement.",
        },
        "commercial-shop-renovation": {
          title: "Rénovation de Boutiques",
          shortDescription:
            "Vitrines commerciales, espaces de vente et rénovations rapides pour professionnels.",
        },
        "office-fit-out": {
          title: "Agencement de Bureaux",
          shortDescription:
            "Cloisons acoustiques métalliques et vitrées, faux plafonds MF et réseaux techniques.",
        },
        "building-maintenance": {
          title: "Maintenance Immobilière",
          shortDescription:
            "Entretien préventif, réparations structurelles, étanchéité de toiture et traitement de l'humidité.",
        },
        "construction-services": {
          title: "Travaux de Construction",
          shortDescription:
            "Terrassement, fondations, charpente acier RSJ, maçonnerie et entreprise générale.",
        },
      },
    },
    why: {
      eyebrow: "Le Standard Alyasin",
      heading: "Pourquoi les Propriétaires & Promoteurs Nous Choisissent",
      pillarLabel: "PILIER",
      items: [
        {
          title: "Société Enregistrée & Assurée (UK)",
          description:
            "Société britannique immatriculée (N° 17464761) avec assurance responsabilité civile et décennale complète.",
        },
        {
          title: "Garantie Structurelle 10 Ans",
          description:
            "Chaque extension, poutre acier RSJ, toiture et ouvrage de maçonnerie est couvert par notre garantie écrite.",
        },
        {
          title: "Contrôle Bâtiment & Normes UK",
          description:
            "Conformité totale aux Building Regulations britanniques, isolation PIR et certifications électriques/plomberie.",
        },
        {
          title: "Devis Forfaitaires Transparents",
          description:
            "Descriptifs détaillés avec paiements échelonnés par jalons et zéro supplément caché.",
        },
        {
          title: "Supervision Dédiée sur Site",
          description:
            "Un interlocuteur unique coordonnant gros œuvre, réseaux, plâtrerie et finitions haut de gamme.",
        },
        {
          title: "Outillage & Précision Laser",
          description:
            "Niveaux laser, ponçage avec extraction de poussière, étaiement Acrow et finitions architecturales.",
        },
      ],
    },
    projects: {
      eyebrow: "Portfolio Sélectionné",
      heading: "Projets Phares au Royaume-Uni",
      openGallery: "Ouvrir la Galerie Complète (49 Photos)",
      closeHint: "Cliquez n'importe où pour fermer",
    },
    beforeAfter: {
      eyebrow: "Transformations Réelles",
      heading: "Comparatif Avant & Après Interactif",
      subtitle:
        "Faites glisser le curseur sur nos véritables chantiers à Manchester et dans le Cheshire pour comparer l'ossature et le rendu final.",
      before: "Avant",
      after: "Après",
    },
    videos: {
      eyebrow: "Cinéma de Chantier • 16 Vidéos",
      heading: "La Construction en Mouvement",
      watchAll: "Voir les 16 Vidéos de Chantier",
    },
    process: {
      eyebrow: "Méthodologie Structurée",
      heading: "De la Visite à la Remise des Clés",
      items: [
        {
          title: "Visite Technique & Conseil",
          duration: "Semaine 1",
          description:
            "Relevé laser sur site à Manchester ou dans le Nord-Ouest et étude de faisabilité structurelle.",
        },
        {
          title: "Conception & Ingénierie",
          duration: "Semaines 2–3",
          description:
            "Calculs de structure, spécifications RSJ, dossiers réglementaires et devis forfaitaire détaillé.",
        },
        {
          title: "Curage & Gros Œuvre",
          duration: "Semaines 4–7",
          description:
            "Fondations, drainage, maçonnerie double paroi, pose d'acier et mise hors d'eau/hors d'air.",
        },
        {
          title: "Réseaux, Isolation & Plâtrerie",
          duration: "Semaines 8–10",
          description:
            "Électricité et plomberie certifiées, isolation thermique PIR, cloisons acoustiques et enduit lisse.",
        },
        {
          title: "Finitions de Luxe & Réception",
          duration: "Semaines 11–12",
          description:
            "Carrelage grand format, menuiserie sur mesure, éclairage architectural et remise des clés.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Avis Clients",
      heading: "La Confiance de Tout Greater Manchester",
    },
    faq: {
      eyebrow: "Informations Pratiques",
      heading: "Questions Fréquentes",
      items: [
        {
          question: "Quelles zones couvre ALYASIN CONSTRUCTION LTD au Royaume-Uni ?",
          answer:
            "Basés à Mullacre Rd, Manchester M22 8DA, nous intervenons dans tout Greater Manchester (Didsbury, Wythenshawe, Sale, Altrincham, Stockport, Trafford) ainsi que dans le Cheshire et le Nord-Ouest.",
        },
        {
          question: "Êtes-vous une entreprise enregistrée et assurée au Royaume-Uni ?",
          answer:
            "Oui. ALYASIN CONSTRUCTION LTD est immatriculée en Angleterre et au Pays de Galles (Companies House N° 17464761) avec assurance complète et garantie structurelle de 10 ans.",
        },
        {
          question: "Gérez-vous la pose de poutres acier (RSJ) et le Building Control ?",
          answer:
            "Oui. Nous travaillons avec des ingénieurs structure pour les ouvertures de murs porteurs, poutres RSJ, fondations et inspections réglementaires.",
        },
        {
          question: "Prenez-vous en charge une rénovation complète de A à Z ?",
          answer:
            "Absolument. Nous assurons une livraison clé en main : démolition, maçonnerie, toiture, plomberie, électricité, plâtrerie, carrelage, cuisine et salle de bain.",
        },
        {
          question: "Comment demander une visite et un devis ?",
          answer:
            "Contactez-nous directement sur WhatsApp ou utilisez notre formulaire de contact. Nous planifions une visite sur site sous 48 heures.",
        },
      ],
    },
    contact: {
      eyebrow: "Consultation Directe",
      heading: "Parlons de Votre Projet",
      intro:
        "Échangez directement avec ALYASIN CONSTRUCTION LTD pour vos extensions, rénovations complètes, toitures ou agencements commerciaux à Manchester.",
      telLabel: "Téléphone Direct",
      officeLabel: "Siège Social",
      hoursLabel: "Horaires d'Ouverture",
      formTitle: "Demander un Devis Forfaitaire",
      formSubtitle: "Évaluation architecturale gratuite sur site à Manchester & Cheshire.",
      nameLabel: "Nom Complet *",
      phoneLabel: "Numéro de Téléphone *",
      postcodeLabel: "Code Postal *",
      serviceLabel: "Service Principal *",
      detailsLabel: "Description & Délais",
      detailsPlaceholder:
        "Décrivez votre projet de rénovation, extension, combles ou local commercial...",
      submitBtn: "Demander une Visite Technique Gratuite",
      successTitle: "Demande Enregistrée",
      successBody:
        "Merci. Notre directeur de projets à Manchester vous contactera sous 24 heures pour confirmer la visite.",
      submitAnother: "Envoyer une Autre Demande",
    },
    footer: {
      ctaEyebrow: "Lancez Votre Projet • Greater Manchester & Cheshire",
      ctaHeading: "Prêt à Construire Quelque Chose d'Exceptionnel ?",
      ctaBody:
        "Planifiez une visite technique sous 48 heures. Devis détaillés à prix fixe couverts par notre garantie structurelle de 10 ans.",
      requestSurvey: "Demander une Visite",
      brandSummary:
        "Rénovation résidentielle et commerciale, extensions, aménagement de combles, toiture et réhabilitation clé en main à Manchester.",
      registeredIn: "Enregistrée en Angleterre et au Pays de Galles",
      coreServices: "Services Clés",
      explore: "Explorer",
      headquarters: "Siège Social",
      privacy: "Confidentialité",
      terms: "Conditions Générales",
      rights: "Tous droits réservés.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      projects: "المشاريع",
      gallery: "معرض الصور",
      videos: "الفيديوهات",
      reviews: "التقييمات",
      contact: "اتصل بنا",
      getQuote: "اطلب عرض سعر",
      callPrefix: "اتصل",
    },
    hero: {
      badge: "مانشستر M22 8DA • شركة مسجلة في بريطانيا رقم 17464761",
      titleStart: "تجديد ",
      titleHighlight: "معماري",
      titleEnd: " وبناء فاخر حسب الطلب.",
      subtitle:
        "تقدم شركة ALYASIN CONSTRUCTION LTD خدمات الترميم السكني الفاخر، توسعات المنازل، تحويل العليات، أعمال الأسقف، والتجهيزات التجارية في مانشستر الكبرى وتشيشير.",
      ctaPrimary: "احجز معاينة مجانية",
      ctaSecondary: "استكشف المشاريع",
      disciplinesLine: "سكني • إنشائي • تجاري",
      scrollLabel: "مرر للاستكشاف",
    },
    stats: [
      "مشروع منجز",
      "سنة خبرة متراكمة",
      "رضا العملاء",
      "حرفي ومهندس متخصص",
    ],
    about: {
      eyebrow: "عن شركة الياسين",
      headline: "هندسة دقيقة تلتقي بالحرفية المعمارية.",
      lead: "شركة ALYASIN CONSTRUCTION LTD هي شركة مقاولات وتجديد رائدة في مانشستر، متخصصة في المتانة الإنشائية، التشطيبات الراقية، وإدارة المشاريع بنظام تسليم المفتاح في شمال غرب إنجلترا.",
      body: "مسجلة بموجب قانون الشركات البريطاني 2006 (رقم 17464761)، وتجمع شركتنا نخبة من الحرفيين والمهندسين الإنشائيين وخبراء التشطيب الداخلي تحت سقف واحد.",
      missionLabel: "رسالتنا",
      mission:
        "تحويل العقارات السكنية والتجارية في المملكة المتحدة عبر هندسة شفافة، جودة مواد لا تقبل المساومة، وتشطيبات معمارية تدوم لعقود.",
      visionLabel: "رؤيتنا",
      vision:
        "أن نكون المعيار الذهبي لتجديد العقارات الفاخرة والبناء الإنشائي في شمال غرب بريطانيا، حيث يختبر كل عميل الوضوح والإتقان والالتزام التام.",
      warrantyBadge: "ضمان إنشائي لمدة 10 سنوات",
      complianceBadge: "مطابق لأنظمة البناء البريطانية",
      cta: "اقرأ ملف الشركة",
      cardEyebrow: "تنفيذ تسليم مفتاح",
      cardTitle: "توسعة منزل حديثة في تشيشير",
      regLabel: "سجل الشركات UK",
      regSub: "مسجلة في إنجلترا وويلز",
    },
    services: {
      eyebrow: "17 تخصصاً هندسياً",
      heading: "الخدمات المعمارية والإنشائية",
      viewAll: "عرض جميع الخدمات الـ 17",
      explore: "استكشف الخدمة",
      categories: {
        All: "الكل",
        Residential: "سكني",
        Structural: "إنشائي",
        Interior: "داخلي",
        Exterior: "خارجي",
        Commercial: "تجاري",
      },
      items: {
        "complete-house-renovations": {
          title: "تجديد المنازل بالكامل",
          shortDescription:
            "تجديد شامل من الطوب العاري حتى التسليم الفاخر في مانشستر الكبرى.",
        },
        "property-refurbishment": {
          title: "ترميم وتحديث العقارات",
          shortDescription:
            "تحديثات عقارية عالية العائد للمنازل والعقارات الاستثمارية وفق أعلى المعايير.",
        },
        "kitchen-renovation": {
          title: "تجديد المطابخ",
          shortDescription:
            "مطابخ مفتوحة حديثة مع إزالة الجدران الحاملة وتركيب جسور RSJ والإضاءة.",
        },
        "bathroom-renovation": {
          title: "تجديد الحمامات",
          shortDescription:
            "حمامات فاخرة بعزل مائي متكامل وخزانات مخفية وبورسلين مقصوص بالليزر.",
        },
        "loft-conversions": {
          title: "تحويل العليات (Loft)",
          shortDescription:
            "تحويل السندرات والأسقف إلى أجنحة نوم ومكاتب مشرقة بنوافذ Velux.",
        },
        "house-extensions": {
          title: "توسعات المنازل",
          shortDescription:
            "توسعات خلفية وجانبية من طابق أو طابقين مع مناور زجاجية وجدران معزولة.",
        },
        "interior-design": {
          title: "التصميم الداخلي",
          shortDescription:
            "جدران تلفاز ومدافئ مدمجة مخصصة، توزيع إضاءة، واختيار أفخم الخامات.",
        },
        flooring: {
          title: "الأرضيات",
          shortDescription:
            "تسوية ليزرية للأرضيات، باركيه هيرينغبون، فينيل فاخر وبورسلين كبير المقاس.",
        },
        "painting-and-decorating": {
          title: "الدهان والديكور",
          shortDescription:
            "صنفرة بدون غبار، رش احترافي، ودهانات داخلية وخارجية عالية المتانة.",
        },
        plastering: {
          title: "أعمال اللياسة والجبس",
          shortDescription:
            "لياسة ناعمة كالزجاج، ألواح جبس معزولة، وتلبيس واجهات خارجية بالسيليكون.",
        },
        tiling: {
          title: "البلاط والسيراميك",
          shortDescription:
            "تركيب دقيق للبورسلين والرخام والموزاييك مع قص الزوايا بدقة متناهية.",
        },
        roofing: {
          title: "أعمال الأسقف والقرميد",
          shortDescription:
            "تجديد الأسقف بالكامل، ألواح الإردواز، الأسقف المسطحة الدافئة وعوازل الرصاص.",
        },
        landscaping: {
          title: "تنسيق الحدائق والممرات",
          shortDescription:
            "تراسات بورسلين، جدران استنادية ملبسة، ممرات حدائق، وأعمال الحفر والتأسيس.",
        },
        "commercial-shop-renovation": {
          title: "تجديد المحلات التجارية",
          shortDescription:
            "واجهات متاجر عصرية وتجهيزات سريعة للمحلات والمطاعم في شمال غرب بريطانيا.",
        },
        "office-fit-out": {
          title: "تجهيز المكاتب",
          shortDescription:
            "قواطع معدنية عازلة للصوت، غرف اجتماعات زجاجية، وأسقف معلقة متكاملة.",
        },
        "building-maintenance": {
          title: "صيانة المباني",
          shortDescription:
            "صيانة وقائية وطارئة للأسقف، معالجة الرطوبة، وإصلاحات إنشائية سريعة.",
        },
        "construction-services": {
          title: "خدمات البناء العامة",
          shortDescription:
            "أعمال الحفر والأساسات، تركيب الجسور الحديدية RSJ، البناء والمقاولات الشاملة.",
        },
      },
    },
    why: {
      eyebrow: "معيار الياسين",
      heading: "لماذا يختارنا أصحاب العقارات والمطورون",
      pillarLabel: "ركيزة",
      items: [
        {
          title: "شركة مسجلة ومؤمنة في بريطانيا",
          description:
            "شركة محدودة مسجلة رسمياً في سجل الشركات البريطاني (رقم 17464761) مع تأمين مسؤولية شامل.",
        },
        {
          title: "ضمان إنشائي لمدة 10 سنوات",
          description:
            "كل توسعة، جسر حديدي، نظام سقف، أو عمل بناء مشمول بضمان خطي لجودة التنفيذ.",
        },
        {
          title: "مطابقة أنظمة البناء البريطانية",
          description:
            "التزام كامل بمعايير Building Regulations وكفاءة العزل الحراري PIR والفحوصات المعتمدة.",
        },
        {
          title: "عروض أسعار ثابتة وشفافة",
          description:
            "جداول كميات مفصلة ودفعات مرتبطة بمراحل الإنجاز دون أي تكاليف خفية.",
        },
        {
          title: "إشراف ميداني مخصص",
          description:
            "مدير مشروع واحد يشرف على الحديد الإنشائي، التمديدات، اللياسة، والتسليم النهائي.",
        },
        {
          title: "معدات حديثة ودقة ليزرية",
          description:
            "أجهزة تسوية بالليزر، صنفرة بشفط الغبار، ودعامات إنشائية احترافية.",
        },
      ],
    },
    projects: {
      eyebrow: "أعمال مختارة",
      heading: "مشاريعنا المميزة في بريطانيا",
      openGallery: "افتح معرض الصور الكامل (49 صورة)",
      closeHint: "انقر في أي مكان للإغلاق",
    },
    beforeAfter: {
      eyebrow: "تحولات حقيقية من الموقع",
      heading: "مقارنة تفاعلية قبل وبعد",
      subtitle:
        "اسحب الفاصل المعماري على صورنا الحقيقية من مواقع العمل في مانشستر وتشيشير لمقارنة مرحلة الهيكل بالتشطيب النهائي.",
      before: "قبل",
      after: "بعد",
    },
    videos: {
      eyebrow: "سينما الموقع • 16 فيديو",
      heading: "البناء في قلب الحدث",
      watchAll: "شاهد جميع الفيديوهات الـ 16",
    },
    process: {
      eyebrow: "منهجية منظمة",
      heading: "من المعاينة حتى تسليم المفتاح",
      items: [
        {
          title: "المعاينة والاستشارة",
          duration: "الأسبوع 1",
          description:
            "تقييم إنشائي في موقع العقار بمانشستر أو شمال غرب بريطانيا مع قياسات ليزرية دقيقة.",
        },
        {
          title: "التصميم والهندسة",
          duration: "الأسبوع 2–3",
          description:
            "الحسابات الإنشائية، مواصفات جسور RSJ، تراخيص البناء، وجدول السعر الثابت.",
        },
        {
          title: "الهدم والأعمال الإنشائية",
          duration: "الأسبوع 4–7",
          description:
            "الأساسات، الصرف الصحي، البناء المعزول، تركيب الحديد، وتغطية السقف المقاوم للعوامل الجوية.",
        },
        {
          title: "التأسيس والعزل واللياسة",
          duration: "الأسبوع 8–10",
          description:
            "تمديدات الكهرباء والسباكة المعتمدة، العزل الحراري PIR، واللياسة الناعمة متعددة الطبقات.",
        },
        {
          title: "التشطيبات الفاخرة والتسليم",
          duration: "الأسبوع 11–12",
          description:
            "تركيب البورسلين، النجارة المخصصة، الإضاءة المعمارية، الفحص النهائي، وتسليم المفتاح.",
        },
      ],
    },
    testimonials: {
      eyebrow: "شهادات العملاء",
      heading: "موثوقون في جميع أنحاء مانشستر الكبرى",
    },
    faq: {
      eyebrow: "إرشادات العملاء",
      heading: "الأسئلة الشائعة",
      items: [
        {
          question: "ما هي المناطق التي تغطيها شركة ALYASIN CONSTRUCTION LTD؟",
          answer:
            "مقرنا في Mullacre Rd, Manchester M22 8DA، ونغطي كامل مانشستر الكبرى (ديدسبوري، ويثينشو، سيل، ألترينشام، ستوكبورت، ترافورد) بالإضافة إلى تشيشير وشمال غرب إنجلترا.",
        },
        {
          question: "هل أنتم شركة بناء مسجلة ومؤمنة في المملكة المتحدة؟",
          answer:
            "نعم، شركة ALYASIN CONSTRUCTION LTD مسجلة رسمياً في إنجلترا وويلز (رقم 17464761) وتحمل تأمين مسؤولية عامة وتأمين عمال وضماناً إنشائياً لمدة 10 سنوات.",
        },
        {
          question: "هل تتولون تركيب الجسور الحديدية (RSJ) وموافقات Building Control؟",
          answer:
            "نعم، ننسق مع المهندسين الإنشائيين لإزالة الجدران الحاملة، تركيب جسور RSJ، الأساسات، وكافة فحوصات مراقبة البناء القانونية.",
        },
        {
          question: "هل تديرون تجديد المنزل بالكامل من التكسير حتى الدهان النهائي؟",
          answer:
            "بالتأكيد، نقدم خدمة تسليم مفتاح متكاملة تشمل الهدم، البناء، السقف، السباكة، الكهرباء، اللياسة، البلاط، المطابخ، الحمامات، وتنسيق الحدائق بعقد واحد.",
        },
        {
          question: "كيف يمكنني طلب معاينة وعرض سعر؟",
          answer:
            "تواصل معنا مباشرة عبر زر واتساب أو أرسل نموذج الطلب في صفحة التواصل، وسنرتب زيارة ميدانية خلال 48 ساعة.",
        },
      ],
    },
    contact: {
      eyebrow: "استشارة مباشرة",
      heading: "ناقش مشروعك معنا",
      intro:
        "تواصل مباشرة مع شركة ALYASIN CONSTRUCTION LTD لتوسعات المنازل، التجديد الشامل، أعمال الأسقف، أو التجهيزات التجارية في مانشستر وتشيشير.",
      telLabel: "الهاتف المباشر",
      officeLabel: "المقر المسجل",
      hoursLabel: "ساعات العمل",
      formTitle: "اطلب عرض سعر ثابت",
      formSubtitle: "معاينة معمارية مجانية في الموقع في مانشستر الكبرى وتشيشير.",
      nameLabel: "الاسم الكامل *",
      phoneLabel: "رقم الهاتف *",
      postcodeLabel: "الرمز البريدي للعقار *",
      serviceLabel: "الخدمة المطلوبة *",
      detailsLabel: "تفاصيل المشروع والجدول الزمني",
      detailsPlaceholder:
        "صف مشروع التجديد أو التوسعة أو تحويل العلية أو التجهيز التجاري...",
      submitBtn: "اطلب معاينة مجانية وعرض سعر",
      successTitle: "تم استلام طلب المعاينة بنجاح",
      successBody:
        "شكراً لتواصلك معنا. سيتواصل معك مدير المشاريع في مانشستر خلال 24 ساعة لتأكيد موعد المعاينة.",
      submitAnother: "إرسال طلب آخر",
    },
    footer: {
      ctaEyebrow: "ابدأ مشروعك • مانشستر الكبرى وتشيشير",
      ctaHeading: "جاهز لبناء مساحة استثنائية؟",
      ctaBody:
        "احجز معاينة معمارية وإنشائية في الموقع خلال 48 ساعة. عروض أسعار مفصلة وثابتة مشمولة بضمان 10 سنوات.",
      requestSurvey: "اطلب معاينة",
      brandSummary:
        "تجديد العقارات السكنية والتجارية، التوسعات، تحويل العليات، الأسقف، والتجهيز المتكامل في مانشستر وشمال غرب بريطانيا.",
      registeredIn: "مسجلة في إنجلترا وويلز",
      coreServices: "الخدمات الرئيسية",
      explore: "استكشف",
      headquarters: "المقر الرئيسي",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};
