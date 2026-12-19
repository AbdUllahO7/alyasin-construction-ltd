export interface ServiceItem {
  slug: string;
  title: string;
  category: "Residential" | "Structural" | "Interior" | "Exterior" | "Commercial";
  shortDescription: string;
  overview: string;
  heroImage: string;
  galleryImages: string[];
  deliverables: string[];
  timeline: string;
  guarantee: string;
  iconName: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "complete-house-renovations",
    title: "Complete House Renovations",
    category: "Residential",
    shortDescription:
      "Full back-to-brick residential transformations across Greater Manchester—from structural strip-out to luxury handover.",
    overview:
      "Our flagship turnkey service takes tired or dated properties back to bare masonry and rebuilds every system to modern architectural standards. We coordinate structural steelwork, damp-proofing, rewiring, central heating, thermal insulation, plastering, and bespoke finishes under one fixed-price contract.",
    heroImage: "/media/images/structural-full-stripout-49.jpeg",
    galleryImages: [
      "/media/images/structural-full-stripout-49.jpeg",
      "/media/images/plastering-open-plan-19.jpeg",
      "/media/images/interior-media-wall-plastered-37.jpeg",
    ],
    deliverables: [
      "Full back-to-brick strip-out and waste clearance",
      "RSJ structural steelwork and Building Control sign-off",
      "Complete electrical rewire & unvented plumbing/heating",
      "PIR thermal insulation, acoustic boarding & skim plastering",
      "Kitchens, bathrooms, flooring, joinery & full decoration",
    ],
    timeline: "8–16 Weeks",
    guarantee: "10-Year Structural Guarantee",
    iconName: "Home",
  },
  {
    slug: "property-refurbishment",
    title: "Property Refurbishment",
    category: "Residential",
    shortDescription:
      "High-ROI residential and HMO refurbishments engineered for homeowners, landlords, and property investors.",
    overview:
      "Whether modernising a family home or upgrading a multi-unit investment property, our refurbishment team delivers rapid, regulation-compliant upgrades that maximise asset value and aesthetic appeal.",
    heroImage: "/media/images/plastering-living-room-09.jpeg",
    galleryImages: [
      "/media/images/plastering-living-room-09.jpeg",
      "/media/images/plastering-staircase-hall-10.jpeg",
      "/media/images/exterior-white-render-scaffold-23.jpeg",
    ],
    deliverables: [
      "Internal layout reconfiguration & stud partitioning",
      "Fire-rated doors, smoke detection & acoustic compliance",
      "Full plastering, flooring & contemporary decorating",
      "Exterior masonry repair and silicone rendering",
    ],
    timeline: "4–10 Weeks",
    guarantee: "5-Year Workmanship Warranty",
    iconName: "Building2",
  },
  {
    slug: "kitchen-renovation",
    title: "Kitchen Renovation",
    category: "Interior",
    shortDescription:
      "Open-plan architectural kitchens with structural wall removals, island services, lighting, and precision installation.",
    overview:
      "Modern kitchens demand seamless coordination between structural engineering and fine joinery. We remove load-bearing walls with certified RSJs, install underfloor heating and porcelain tiling, and fit bespoke cabinetry with stone worktops.",
    heroImage: "/media/images/extension-steel-rsj-acrow-27.jpeg",
    galleryImages: [
      "/media/images/extension-steel-rsj-acrow-27.jpeg",
      "/media/images/extension-lantern-interior-38.jpeg",
      "/media/images/plastering-open-plan-19.jpeg",
    ],
    deliverables: [
      "Load-bearing wall removal & RSJ beam installation",
      "First-fix plumbing, gas, extraction & smart lighting",
      "Bespoke cabinetry, quartz/granite worktops & islands",
      "Large-format porcelain or engineered wood flooring",
    ],
    timeline: "3–6 Weeks",
    guarantee: "5-Year Installation Warranty",
    iconName: "UtensilsCrossed",
  },
  {
    slug: "bathroom-renovation",
    title: "Bathroom Renovation",
    category: "Interior",
    shortDescription:
      "Spa-inspired bathrooms and wetrooms with waterproof tanking, concealed cisterns, and rectified porcelain.",
    overview:
      "We build bathrooms that never leak and age gracefully. Every wet zone is lined with waterproof tile backer boards and liquid tanking membranes before our tilers lay large-format porcelain with laser-leveled precision.",
    heroImage: "/media/images/bathroom-modern-grey-after-22.jpeg",
    galleryImages: [
      "/media/images/bathroom-modern-grey-after-22.jpeg",
      "/media/images/bathroom-porcelain-tiling-14.jpeg",
      "/media/images/bathroom-wetroom-backerboard-32.jpeg",
    ],
    deliverables: [
      "Full strip-out & moisture-resistant backer-boarding",
      "Concealed shower valves, wall-hung WCs & heated rails",
      "Rectified porcelain wall/floor tiling & epoxy grouting",
      "Extractor ventilation & recessed LED niche lighting",
    ],
    timeline: "2–3 Weeks",
    guarantee: "10-Year Waterproofing Guarantee",
    iconName: "Bath",
  },
  {
    slug: "loft-conversions",
    title: "Loft Conversions",
    category: "Structural",
    shortDescription:
      "Dormer, hip-to-gable, and Velux loft conversions creating sunlit master suites and home offices.",
    overview:
      "Unlock valuable square footage without sacrificing garden space. We engineer steel ridge beams, floor joists, dormer framing, high-density PIR insulation, and bespoke staircases tailored to UK Building Regulations.",
    heroImage: "/media/images/roofing-rafters-skylight-02.jpeg",
    galleryImages: [
      "/media/images/roofing-rafters-skylight-02.jpeg",
      "/media/images/roofing-exposed-joists-steel-42.jpeg",
      "/media/images/extension-pitched-roof-glazing-15.jpeg",
    ],
    deliverables: [
      "Structural steel ridge & purlin installation",
      "Dormer construction, Velux skylights & Juliet balconies",
      "Part L compliant PIR thermal insulation & vapour control",
      "Bespoke staircase joinery & en-suite plumbing",
    ],
    timeline: "6–10 Weeks",
    guarantee: "10-Year Structural Guarantee",
    iconName: "ArrowUpRight",
  },
  {
    slug: "house-extensions",
    title: "House Extensions",
    category: "Structural",
    shortDescription:
      "Single and two-storey rear and side extensions with roof lanterns, bi-fold glazing, and insulated cavity walls.",
    overview:
      "Designed to blend seamlessly with existing architecture or introduce bold contemporary contrast, our extensions are built on engineered foundations with foil-faced cavity insulation, warm roofs, and anthracite glazing.",
    heroImage: "/media/images/extension-finished-luxury-exterior-45.jpeg",
    galleryImages: [
      "/media/images/extension-finished-luxury-exterior-45.jpeg",
      "/media/images/extension-roof-lantern-joists-28.jpeg",
      "/media/images/extension-cavity-brick-block-21.jpeg",
    ],
    deliverables: [
      "Excavation, trench-fill foundations & drainage",
      "Insulated brick & block cavity walls",
      "Warm flat roofs, pitched roofs & glazed sky lanterns",
      "Bi-fold / sliding aluminium doors & architectural render",
    ],
    timeline: "10–16 Weeks",
    guarantee: "10-Year Structural Guarantee",
    iconName: "Maximize2",
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    category: "Interior",
    shortDescription:
      "Architectural interior concepts, bespoke media walls, lighting schemes, and curated material palettes.",
    overview:
      "We bridge the gap between design vision and physical buildability—creating bespoke recessed fireplace media walls, feature panelling, concealed LED coving, and cohesive room-by-room material specifications.",
    heroImage: "/media/images/interior-media-wall-plastered-37.jpeg",
    galleryImages: [
      "/media/images/interior-media-wall-plastered-37.jpeg",
      "/media/images/interior-media-wall-framing-36.jpeg",
      "/media/images/joinery-bespoke-door-41.jpeg",
    ],
    deliverables: [
      "Space planning & 3D architectural layout concepts",
      "Bespoke media walls & recessed fireplace joinery",
      "Architectural lighting design & smart switching",
      "Curated stone, timber, paint & hardware schedules",
    ],
    timeline: "2–6 Weeks",
    guarantee: "5-Year Craftsmanship Warranty",
    iconName: "Sparkles",
  },
  {
    slug: "flooring",
    title: "Flooring",
    category: "Interior",
    shortDescription:
      "Laser-leveled subfloors, herringbone engineered oak, luxury vinyl tile, and large-format porcelain.",
    overview:
      "A flawless floor starts beneath the surface. We prepare concrete and timber subfloors with self-levelling compounds and acoustic underlays before installing herringbone timber, LVT, or rectified stone.",
    heroImage: "/media/images/extension-blockwork-floor-06.jpeg",
    galleryImages: [
      "/media/images/extension-blockwork-floor-06.jpeg",
      "/media/images/bathroom-porcelain-tiling-14.jpeg",
      "/media/images/plastering-open-plan-19.jpeg",
    ],
    deliverables: [
      "Self-levelling latex screeds & damp-proof membranes",
      "Herringbone & plank engineered oak installation",
      "Large-format porcelain & natural stone laying",
      "Undercut architraves & flush threshold trims",
    ],
    timeline: "3–10 Days",
    guarantee: "5-Year Installation Warranty",
    iconName: "Layers",
  },
  {
    slug: "painting-and-decorating",
    title: "Painting & Decorating",
    category: "Interior",
    shortDescription:
      "Dust-extracted preparation, airless spray finishes, architectural wallcoverings, and durable exterior coatings.",
    overview:
      "Our decorators work exclusively on properly prepared substrates—mist-coating fresh plaster, filling and Festool-sanding woodwork, and applying trade-grade matte emulsions and satinwood lacquers.",
    heroImage: "/media/images/plastering-staircase-hall-10.jpeg",
    galleryImages: [
      "/media/images/plastering-staircase-hall-10.jpeg",
      "/media/images/joinery-bespoke-door-41.jpeg",
      "/media/images/extension-white-render-finished-34.jpeg",
    ],
    deliverables: [
      "Dust-free sanding & architectural caulking",
      "Mist-coating & multi-coat premium trade emulsions",
      "Fine-finish satin/eggshell woodwork & door spraying",
      "Exterior masonry & breathable facade coatings",
    ],
    timeline: "1–3 Weeks",
    guarantee: "3-Year Finish Warranty",
    iconName: "Paintbrush",
  },
  {
    slug: "plastering",
    title: "Plastering",
    category: "Interior",
    shortDescription:
      "Glass-smooth multi-coat gypsum skimming, drylining, dot-and-dab, and K-Rend exterior rendering.",
    overview:
      "Plastering defines the light quality of every room. Our master plasterers deliver mirror-flat walls, razor-sharp corner beads, insulated drylining, and weather-resistant silicone exterior renders.",
    heroImage: "/media/images/plastering-living-room-09.jpeg",
    galleryImages: [
      "/media/images/plastering-living-room-09.jpeg",
      "/media/images/interior-drylining-brick-26.jpeg",
      "/media/images/exterior-white-render-scaffold-23.jpeg",
    ],
    deliverables: [
      "Two-coat Thistle multi-finish skim plastering",
      "Insulated plasterboard dot-and-dab & tape-and-jointing",
      "Hardwall backing coats & damp-proof sand-cement",
      "Silicone & monocouche exterior rendering",
    ],
    timeline: "3–14 Days",
    guarantee: "5-Year Adhesion Warranty",
    iconName: "Brush",
  },
  {
    slug: "tiling",
    title: "Tiling",
    category: "Interior",
    shortDescription:
      "Precision wall and floor tiling in porcelain, marble, ceramic, and mosaic with mitred edges.",
    overview:
      "Using laser datum lines and mechanical levelling systems, we set out complex tile layouts with balanced cuts, mitred external corners, and stain-proof grout finishes.",
    heroImage: "/media/images/bathroom-porcelain-tiling-14.jpeg",
    galleryImages: [
      "/media/images/bathroom-porcelain-tiling-14.jpeg",
      "/media/images/bathroom-tiling-towel-rail-20.jpeg",
      "/media/images/bathroom-modern-grey-after-22.jpeg",
    ],
    deliverables: [
      "Uncoupling membranes for heated & timber floors",
      "Large-format rectified porcelain & natural stone",
      "Mitred edges, recessed niches & brushed metal trims",
      "Epoxy & flexible polymer-modified grouting",
    ],
    timeline: "3–10 Days",
    guarantee: "5-Year Workmanship Warranty",
    iconName: "Grid",
  },
  {
    slug: "roofing",
    title: "Roofing",
    category: "Exterior",
    shortDescription:
      "Complete re-roofs, natural slate & tile pitched roofs, warm flat roofs, and Code 4 lead flashing.",
    overview:
      "We protect your property from the top down. Our roofing specialists strip aged coverings to bare rafters, install breathable membranes and treated battens, lay slate or concrete tiles, and dress chimneys in Code 4/5 lead.",
    heroImage: "/media/images/roofing-finished-grey-gable-44.jpeg",
    galleryImages: [
      "/media/images/roofing-finished-grey-gable-44.jpeg",
      "/media/images/roofing-panoramic-battens-12.jpeg",
      "/media/images/roofing-ridge-flashing-after-04.jpeg",
    ],
    deliverables: [
      "Full roof strip-out & rafter/joist remediation",
      "Vapour-permeable membranes & graded timber battens",
      "Natural slate, clay & anthracite interlocking tiles",
      "EPDM / GRP warm flat roofs & chimney leadwork",
    ],
    timeline: "1–3 Weeks",
    guarantee: "15-Year Weatherproofing Guarantee",
    iconName: "Triangle",
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    category: "Exterior",
    shortDescription:
      "Architectural porcelain patios, rendered retaining walls, garden pathways, and structural groundworks.",
    overview:
      "Extend your living space outdoors with engineered drainage, compacted sub-bases, porcelain or sandstone paving, rendered boundary walls, and bespoke timber sleeper borders.",
    heroImage: "/media/images/landscaping-patio-paving-after-35.jpeg",
    galleryImages: [
      "/media/images/landscaping-patio-paving-after-35.jpeg",
      "/media/images/landscaping-retaining-wall-33.jpeg",
      "/media/images/landscaping-pathway-before-24.jpeg",
    ],
    deliverables: [
      "Site excavation, French drains & ACO channel drainage",
      "Porcelain & Indian sandstone patios on full mortar beds",
      "Rendered blockwork retaining walls & architectural piers",
      "Driveways, pathways, steps & garden lighting",
    ],
    timeline: "1–4 Weeks",
    guarantee: "5-Year Structural Paving Warranty",
    iconName: "Trees",
  },
  {
    slug: "commercial-shop-renovation",
    title: "Commercial Shop Renovation",
    category: "Commercial",
    shortDescription:
      "High-impact retail storefronts, hospitality interiors, and rapid commercial turnarounds across the North West.",
    overview:
      "Minimise downtime and elevate brand presence. We deliver retail shopfits, structural alterations, display lighting, durable commercial flooring, and compliant fire-safety partitioning on tight commercial schedules.",
    heroImage: "/media/images/commercial-metal-stud-partition-40.jpeg",
    galleryImages: [
      "/media/images/commercial-metal-stud-partition-40.jpeg",
      "/media/images/structural-full-stripout-49.jpeg",
      "/media/images/exterior-white-render-scaffold-23.jpeg",
    ],
    deliverables: [
      "Out-of-hours & fast-track retail strip-out",
      "Shopfront glazing, signage framing & facade render",
      "MF suspended ceilings & feature lighting grids",
      "Heavy-duty commercial flooring & bespoke counters",
    ],
    timeline: "2–8 Weeks",
    guarantee: "5-Year Commercial Warranty",
    iconName: "Store",
  },
  {
    slug: "office-fit-out",
    title: "Office Fit-Out",
    category: "Commercial",
    shortDescription:
      "Cat A & Cat B office fit-outs featuring acoustic metal-stud partitions, glass meeting rooms, and MEP.",
    overview:
      "Create productive, modern workplaces engineered for acoustic privacy and architectural polish. Our commercial teams install galvanised metal-stud walls, MF ceilings, data-ready perimeter trunking, and breakout kitchens.",
    heroImage: "/media/images/commercial-metal-stud-partition-40.jpeg",
    galleryImages: [
      "/media/images/commercial-metal-stud-partition-40.jpeg",
      "/media/images/interior-drylining-brick-26.jpeg",
      "/media/images/plastering-open-plan-19.jpeg",
    ],
    deliverables: [
      "Acoustic metal-stud & glazed partitioning systems",
      "Suspended ceiling grids & integrated LED panels",
      "Breakout kitchens, washrooms & tea points",
      "Full electrical, data & HVAC coordination",
    ],
    timeline: "3–10 Weeks",
    guarantee: "5-Year Commercial Warranty",
    iconName: "Briefcase",
  },
  {
    slug: "building-maintenance",
    title: "Building Maintenance",
    category: "Commercial",
    shortDescription:
      "Planned preventative maintenance, reactive structural repairs, roofing, and damp remediation.",
    overview:
      "Protect residential portfolios and commercial premises with rapid-response building maintenance—covering roof leak repairs, lead flashing, repointing, plaster patching, and structural upkeep.",
    heroImage: "/media/images/roofing-ridge-flashing-after-04.jpeg",
    galleryImages: [
      "/media/images/roofing-ridge-flashing-after-04.jpeg",
      "/media/images/interior-brick-damp-prep-39.jpeg",
      "/media/images/exterior-side-scaffold-30.jpeg",
    ],
    deliverables: [
      "Reactive roof, gutter & leadwork repairs",
      "Brickwork repointing, lintel & damp remediation",
      "Commercial & residential planned maintenance",
      "Insurance reinstatement & compliance upgrades",
    ],
    timeline: "Same-Week Response",
    guarantee: "Workmanship Backed",
    iconName: "Wrench",
  },
  {
    slug: "construction-services",
    title: "Construction Services",
    category: "Structural",
    shortDescription:
      "Groundworks, foundations, structural steel RSJs, masonry, and turnkey general contracting.",
    overview:
      "Core civil and structural building services delivered by experienced site managers and certified trades. From deep trench foundations and drainage to multi-storey blockwork and steel frames, we build with engineering rigour.",
    heroImage: "/media/images/extension-cavity-wall-props-48.jpeg",
    galleryImages: [
      "/media/images/extension-cavity-wall-props-48.jpeg",
      "/media/images/structural-rsj-beam-prop-29.jpeg",
      "/media/images/extension-two-storey-scaffold-16.jpeg",
    ],
    deliverables: [
      "Site clearance, foundations & below-ground drainage",
      "Structural steel fabrication & crane/Acrow installation",
      "Facing brickwork, blockwork & cavity insulation",
      "Principal contractor site management & CDM compliance",
    ],
    timeline: "Project Specific",
    guarantee: "10-Year Structural Guarantee",
    iconName: "HardHat",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
