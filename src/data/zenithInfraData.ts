import type { Dish } from "@/components/ui/dish-orbit-carousel";
import type { WashSlide } from "@/components/ui/colour-wash";
import type { DrumItem } from "@/components/ui/word-drum";

export const DEFAULT_LOCATIONS: WashSlide[] = [
  {
    src: "/images/zenith/skyline-residences.jpg",
    alt: "Zenith Crest — Worli Sea Face, Mumbai",
    word: "Mumbai",
    title: "Mumbai · Worli, BKC & South Mumbai",
    caption: "Flagship sky residences, duplex penthouses, and Grade-A+ commercial landmarks across Mumbai.",
    address: "Dr. Annie Besant Road, Worli Sea Face, Mumbai, Maharashtra 400018",
    colour: "#d97706",
    ink: "#451a03",
  },
  {
    src: "/images/zenith/biophilic-terraces.jpg",
    alt: "Emerald Terraces — Koregaon Park, Pune",
    word: "Pune",
    title: "Pune · Koregaon Park & Baner",
    caption: "Biophilic stepped residences, IT business hubs, and greenbelt communities in Pune.",
    address: "Lane 7, Koregaon Park Annexe, Pune, Maharashtra 411001",
    colour: "#1e4d40",
    ink: "#ecfdf5",
  },
  {
    src: "/images/zenith/commercial-tower.jpg",
    alt: "Aero City — Navi Mumbai International Airport Corridor",
    word: "Navi Mumbai",
    title: "Navi Mumbai · NMIA & Atal Setu",
    caption: "120-acre integrated smart townships, commercial towers, and sky-club residences near NMIA.",
    address: "Ulwe-Panvel Expressway, NMIA Corridor, Navi Mumbai, Maharashtra 410206",
    colour: "#1e293b",
    ink: "#f8fafc",
  },
  {
    src: "/images/zenith/waterfront-villa.jpg",
    alt: "Marina Vista — Nerul & Assagao, North Goa",
    word: "Goa",
    title: "Goa · Assagao & Nerul Estates",
    caption: "Private 4 & 5 BHK coastal pool villas blending contemporary glass with Goan teakwood and laterite.",
    address: "Nerul-Coco Beach Road, Assagao & Nerul, North Goa 403114",
    colour: "#0f766e",
    ink: "#ecfdf5",
  },
];

export const DEFAULT_AMENITIES: DrumItem[] = [
  {
    src: "/images/zenith/sky-clubhouse.jpg",
    alt: "Infinity Sky Club",
    title: "Infinity Sky Club",
    caption:
      "45,000 sq. ft. elevated residents' sanctuary with heated rooftop lap pools, cabanas, and skyline lounges.",
  },
  {
    src: "/images/zenith/biophilic-terraces.jpg",
    alt: "Biophilic Podium Parks",
    title: "Biophilic Podium Parks",
    caption:
      "Over 65% open landscaped greens, car-free forest trails, and native sensory gardens across every project.",
  },
  {
    src: "/images/zenith/commercial-tower.jpg",
    alt: "IGBC & LEED Platinum",
    title: "IGBC & LEED Platinum",
    caption:
      "Net-zero ready engineering with rooftop solar microgrids, rainwater harvesting, and low-E glazing.",
  },
  {
    src: "/images/zenith/penthouse-interior.jpg",
    alt: "24/7 White-Glove Concierge",
    title: "24/7 White-Glove Concierge",
    caption:
      "Dedicated estate hospitality, valet arrival, biometric elevator access, and private residence management.",
  },
  {
    src: "/images/zenith/skyline-residences.jpg",
    alt: "Vaastu & Smart Automation",
    title: "Vaastu & Smart Automation",
    caption:
      "100% Vaastu-compliant floorplans paired with app-controlled circadian lighting, VRV air purification, and digital key entry.",
  },
  {
    src: "/images/zenith/waterfront-villa.jpg",
    alt: "Wellness & Spa Pavilion",
    title: "Wellness & Spa Pavilion",
    caption:
      "Infrared saunas, cold-plunge recovery suites, Pilates studios, and tranquil hydrotherapy pools.",
  },
  {
    src: "/images/zenith/commercial-tower.jpg",
    alt: "EV & Smart Mobility",
    title: "EV & Smart Mobility",
    caption:
      "100% EV-ready subterranean parking bays with fast DC chargers, cycle docks, and shuttle loops.",
  },
  {
    src: "/images/zenith/penthouse-interior.jpg",
    alt: "Executive Co-Work Lounge",
    title: "Executive Co-Work Lounge",
    caption:
      "Soundproof private boardrooms, fiber redundancy, and podcast suites built for modern leadership.",
  },
  {
    src: "/images/zenith/skyline-residences.jpg",
    alt: "MahaRERA & State RERA Assurance",
    title: "MahaRERA & State RERA Assurance",
    caption:
      "Escrow-protected construction milestones, transparent carpet-area disclosures, and a 10-year structural warranty.",
  },
  {
    src: "/images/zenith/waterfront-villa.jpg",
    alt: "NRI & OCI Investment Desk",
    title: "NRI & OCI Investment Desk",
    caption:
      "Dedicated FEMA-compliant legal, home-loan, and turnkey property management support for global Indian buyers.",
  },
];

export type OtherItem = {
  slug: string;
  tag: string;
  title: string;
  heroTitle: string;
  summary: string;
  cta: string;
  image: string;
};

export const DEFAULT_OTHERS: OtherItem[] = [
  {
    slug: "about",
    tag: "Company & Vision",
    title: "About Zenith Infra Ltd.",
    heroTitle: "Engineering Landmarks That Endure Generations",
    summary:
      "An Indian architectural real estate developer crafting Vaastu-compliant residences, coastal villas, and Grade-A+ commercial landmarks with a 10-year structural warranty.",
    cta: "Read Full Story →",
    image: "/images/zenith/skyline-residences.jpg",
  },
  {
    slug: "rera",
    tag: "Governance & Trust",
    title: "RERA & Legal Compliance",
    heroTitle: "RERA & Legal Compliance",
    summary:
      "Registered across MahaRERA, Goa RERA, Karnataka RERA, and Haryana RERA with escrow-protected construction milestones and transparent carpet-area disclosures.",
    cta: "View Compliance Details →",
    image: "/images/zenith/commercial-tower.jpg",
  },
  {
    slug: "nri-advisory",
    tag: "Global Indians",
    title: "NRI & Global Advisory",
    heroTitle: "NRI & Global Advisory",
    summary:
      "FEMA-compliant legal structuring, home-loan assistance, virtual site tours, and turnkey estate management for NRI & OCI investors worldwide.",
    cta: "Explore NRI Desk →",
    image: "/images/zenith/waterfront-villa.jpg",
  },
];

export type WorkItem = {
  name: string;
  city: string;
  status: string;
  area: string;
  image: string;
  brochureUrl?: string;
};

export const DEFAULT_WORKS: WorkItem[] = [
  {
    name: "Zenith Chambers · BKC",
    city: "Mumbai",
    status: "Delivered 2024",
    area: "1.4M Sq. Ft. Commercial",
    image: "/images/zenith/commercial-tower.jpg",
  },
  {
    name: "Zenith Veranda · Alibaug",
    city: "Maharashtra",
    status: "Delivered 2025",
    area: "36 Coastal Estates",
    image: "/images/zenith/waterfront-villa.jpg",
  },
  {
    name: "Zenith Canopy · Indiranagar",
    city: "Bengaluru",
    status: "Ongoing · 2026",
    area: "4.2M Sq. Ft. Biophilic",
    image: "/images/zenith/biophilic-terraces.jpg",
  },
  {
    name: "Zenith Crown · Worli",
    city: "Mumbai",
    status: "Ongoing · 2026",
    area: "62-Storey Sky Residences",
    image: "/images/zenith/skyline-residences.jpg",
  },
];

export type FeatureFlowNode = {
  step: string;
  label: string;
  detail: string;
};

export type FeatureGraphBar = {
  label: string;
  value: number; // 0-100
  note: string;
};

export type FeaturePointer = {
  title: string;
  summary: string;
};

export type ZenithPropertyDetail = Dish & {
  id: number;
  route: string;
  city?: string;
  projectType?: string;
  virtualTourUrl?: string;
  headline: string;
  brochureUrl?: string;
  gallery?: string[];
  flowTitle: string;
  flowNodes: [FeatureFlowNode, FeatureFlowNode, FeatureFlowNode, FeatureFlowNode];
  graphTitle: string;
  graphBars: [FeatureGraphBar, FeatureGraphBar, FeatureGraphBar];
  pointers: [FeaturePointer, FeaturePointer, FeaturePointer, FeaturePointer];
  useCase: {
    scenario: string;
    outcome: string;
  };
};

export const ZENITH_PROPERTIES: ZenithPropertyDetail[] = [
  {
    id: 1,
    route: "/#visit",
    city: "Mumbai",
    projectType: "Residential",
    eyebrow: "#01 · Zenith Infra Flagship",
    title: "Zenith Crest",
    subtitle: "Residences",
    label: "Zenith Crest Residences",
    image: "/images/zenith/skyline-residences.jpg",
    alt: "Zenith Crest Residences",
    rating: 4.9,
    chef: "Residential Division",
    kitchen: "Worli Sea Face, Mumbai · MahaRERA · 2026",
    description:
      "Vaastu-compliant 3 & 4 BHK sea-view sky residences featuring double-height foyers, wrap-around decks, and Sea Link vistas.",
    likes: 2480,
    ingredients: ["3 & 4 BHK", "MahaRERA", "Vaastu-Aligned", "IGBC Platinum"],
    accent: "#d97706",
    headline: "Elevated urban living engineered for natural light, acoustic calm, and timeless architectural presence.",
    flowTitle: "Ownership & Handover Journey",
    flowNodes: [
      { step: "01", label: "Private Tour", detail: "Guided walkthrough of sky-deck show suites" },
      { step: "02", label: "Floorplan Select", detail: "Choose east or west skyline orientations" },
      { step: "03", label: "Bespoke Finishes", detail: "Curate Italian marble & smart-home automation" },
      { step: "04", label: "Key Handover", detail: "RERA-assured delivery with 10-year structural care" },
    ],
    graphTitle: "Development Value Index",
    graphBars: [
      { label: "Location Appreciation", value: 96, note: "Prime Worli Sea Face & Coastal Road frontage" },
      { label: "Green Energy Efficiency", value: 94, note: "IGBC Platinum solar & rainwater harvesting" },
      { label: "Transit & Metro Access", value: 92, note: "5 mins to Bandra-Worli Sea Link & Metro" },
    ],
    pointers: [
      {
        title: "Column-Free Corner Living",
        summary:
          "Post-tensioned structural slabs enable expansive 270-degree corner living rooms with floor-to-ceiling low-E acoustic glazing.",
      },
      {
        title: "Three-Tier Podium Gardens",
        summary:
          "Over 65% open landscaped podiums keep vehicular movement strictly subterranean, creating a serene car-free sanctuary.",
      },
      {
        title: "Integrated Smart Climate & Security",
        summary:
          "Biometric elevator access, automated circadian lighting, and VRV air purification come pre-configured in every residence.",
      },
      {
        title: "RERA-Compliant Transparency",
        summary:
          "Milestone-linked payment schedules, escrow-protected construction tracking, and quarterly structural audit reports.",
      },
    ],
    useCase: {
      scenario:
        "A senior executive family seeking a quiet, walkable luxury residence within 10 minutes of the financial core and international schools.",
      outcome:
        "They select a 4 BHK Sky-Deck residence at Zenith Crest—cutting daily commute time by 70% while gaining a private 380 sq. ft. terrace.",
    },
  },
  {
    id: 2,
    route: "/#visit",
    city: "Goa",
    projectType: "Luxury Villas",
    eyebrow: "#02 · Zenith Infra Waterfront",
    title: "Marina Vista",
    subtitle: "Villas",
    label: "Marina Vista Villas",
    image: "/images/zenith/waterfront-villa.jpg",
    alt: "Marina Vista Villas",
    rating: 4.9,
    chef: "Bespoke Villas",
    kitchen: "Nerul & Assagao, North Goa · 28 Villas",
    description:
      "Private 4 & 5 BHK coastal villas with cantilevered infinity pools, Goan teakwood pavilions, and lush tropical gardens.",
    likes: 2190,
    ingredients: ["4 & 5 BHK Villas", "Goa RERA", "Infinity Pool", "Teak & Laterite"],
    accent: "#0f766e",
    headline: "Architectural coastal sanctuaries where indoor living dissolves seamlessly into the horizon.",
    flowTitle: "Bespoke Villa Acquisition",
    flowNodes: [
      { step: "01", label: "Plot Selection", detail: "Pick corner lagoon or promenade-facing plots" },
      { step: "02", label: "Architect Brief", detail: "Tailor pool deck, courtyard & lift layout" },
      { step: "03", label: "Marine-Grade Build", detail: "Corrosion-proof glazing & teak joinery" },
      { step: "04", label: "Concierge Move-In", detail: "Dedicated estate & pool maintenance team" },
    ],
    graphTitle: "Coastal Estate Benchmarks",
    graphBars: [
      { label: "Scarcity & Resale Value", value: 98, note: "Only 28 low-density waterfront plots" },
      { label: "Coastal Resilience", value: 95, note: "Marine-grade concrete & hurricane glazing" },
      { label: "Privacy & Security", value: 94, note: "Gated peninsula with 24/7 marine patrol" },
    ],
    pointers: [
      {
        title: "Cantilevered Infinity Edge Pools",
        summary:
          "Each villa features a temperature-controlled saltwater infinity pool overlooking the marina promenade.",
      },
      {
        title: "Cross-Ventilated Courtyard Plan",
        summary:
          "Central double-height water courts naturally cool interior living spaces and bring sea breezes throughout the home.",
      },
      {
        title: "Private Elevator & Staff Wing",
        summary:
          "Seamless vertical circulation across three levels with separate service entry and back-of-house utility zones.",
      },
      {
        title: "Turnkey Landscape & Lighting",
        summary:
          "Native coastal flora, automated drip irrigation, and warm architectural exterior lighting designed by studio landscapers.",
      },
    ],
    useCase: {
      scenario:
        "An NRI investor looking for a low-density trophy coastal asset with strong long-term capital appreciation and managed upkeep.",
      outcome:
        "They acquire Villa 14 at Marina Vista with full Zenith Estate Management—enjoying effortless seasonal stays and year-round asset care.",
    },
  },
  {
    id: 3,
    route: "/#visit",
    city: "Mumbai",
    projectType: "Office & Business Hub",
    eyebrow: "#03 · Zenith Infra Commercial",
    title: "Zenith One",
    subtitle: "Business Hub",
    label: "Zenith One Business Hub",
    image: "/images/zenith/commercial-tower.jpg",
    alt: "Zenith One Business Hub",
    rating: 4.8,
    chef: "Commercial & IT",
    kitchen: "BKC & Lower Parel, Mumbai · Grade-A+",
    description:
      "LEED Platinum Grade-A+ IT & GCC commercial headquarters with sculptural glass atriums, sky terraces, and metro connectivity.",
    likes: 1960,
    ingredients: ["LEED Platinum", "35k Sq.Ft. Plates", "100% DG Backup", "Metro Link"],
    accent: "#3730a3",
    headline: "Next-generation Grade-A workspaces designed for global enterprises, tech campuses, and flagship headquarters.",
    flowTitle: "Enterprise Leasing & Fit-Out",
    flowNodes: [
      { step: "01", label: "Space Audit", detail: "Match 5,000 to 150,000 sq. ft. contiguous plates" },
      { step: "02", label: "Warm-Shell Spec", detail: "High-capacity HVAC, dual power & fiber redundancy" },
      { step: "03", label: "Custom Fit-Out", detail: "45-day rapid enterprise interior commissioning" },
      { step: "04", label: "Smart Operations", detail: "App-based visitor access, parking & energy analytics" },
    ],
    graphTitle: "Enterprise Performance Metrics",
    graphBars: [
      { label: "Operational Uptime", value: 99, note: "N+1 power & dual-carrier dark fiber" },
      { label: "Tenant Retention", value: 93, note: "Fortune 500 & global GCC occupiers" },
      { label: "Energy Cost Savings", value: 89, note: "Double-skin solar-control curtain wall" },
    ],
    pointers: [
      {
        title: "Column-Span 35,000 Sq. Ft. Floorplates",
        summary:
          "Flexible open-plan structural grids allow enterprises to configure collaborative studios, trading floors, or R&D labs effortlessly.",
      },
      {
        title: "Destination-Controlled High-Speed Lifts",
        summary:
          "AI-dispatched elevator banks keep peak-hour wait times under 22 seconds across all 32 commercial levels.",
      },
      {
        title: "100% EV-Ready Basement Parking",
        summary:
          "Four levels of subterranean parking with fast DC chargers, cycle docks, and end-of-trip shower facilities.",
      },
      {
        title: "Curated Ground-Level Retail Plaza",
        summary:
          "Artisanal dining, banking, and conference auditoriums integrated into the shaded public plaza.",
      },
    ],
    useCase: {
      scenario:
        "A multinational engineering firm consolidating three scattered offices into a single sustainable regional headquarters.",
      outcome:
        "They lease two contiguous floors at Zenith One—reducing facility energy overhead by 28% and boosting hybrid attendance.",
    },
  },
  {
    id: 4,
    route: "/#visit",
    city: "Mumbai",
    projectType: "Penthouses",
    eyebrow: "#04 · Zenith Infra Signature",
    title: "Skyline",
    subtitle: "Penthouses",
    label: "Skyline Penthouses",
    image: "/images/zenith/penthouse-interior.jpg",
    alt: "Skyline Penthouses",
    rating: 5.0,
    chef: "Ultra-Luxury",
    kitchen: "Malabar Hill & Worli, Mumbai · Crown Levels",
    description:
      "6,200+ sq. ft. duplex sky penthouses crowned above the NCR skyline with travertine interiors, 14-foot ceilings, and Aravalli views.",
    likes: 2740,
    ingredients: ["6,200+ Sq.Ft.", "14ft Ceilings", "Private Lift", "Aravalli Views"],
    accent: "#b45309",
    headline: "Bespoke duplex residences at the crown of the skyline, crafted for collectors of rare architecture.",
    flowTitle: "Private Client Acquisition",
    flowNodes: [
      { step: "01", label: "Private Viewing", detail: "Sunset helicopter or chauffeur arrival tour" },
      { step: "02", label: "Interior Atelier", detail: "Collaborate with Milanese interior architects" },
      { step: "03", label: "Art & Acoustics", detail: "Museum-grade lighting & acoustic wall systems" },
      { step: "04", label: "White-Glove Care", detail: "Dedicated butler, valet & concierge desk" },
    ],
    graphTitle: "Ultra-Luxury Craft Index",
    graphBars: [
      { label: "Spatial Volume & Light", value: 97, note: "14-foot clear floor-to-ceiling height" },
      { label: "Material Provenance", value: 96, note: "Honed travertine, walnut & bronze" },
      { label: "Exclusivity", value: 99, note: "Only 2 residences per crown floor" },
    ],
    pointers: [
      {
        title: "Private Keyed Elevator Vestibule",
        summary:
          "Step directly from your dedicated high-speed elevator into a private art gallery foyer with zero shared corridors.",
      },
      {
        title: "Entertainer's Sky Terrace",
        summary:
          "Outdoor summer kitchen, sunken firepit lounge, and unobstructed sunset views engineered for private gatherings.",
      },
      {
        title: "Chef's Show & Prep Kitchens",
        summary:
          "Dual kitchen architecture pairing an architectural Gaggenau island with a concealed commercial-grade service kitchen.",
      },
      {
        title: "Acoustic & Thermal Sanctuary",
        summary:
          "Triple-laminated glazing isolates city sound completely while maintaining effortless indoor climate stability.",
      },
    ],
    useCase: {
      scenario:
        "A design-conscious founder seeking an iconic duplex residence suited for hosting international guests and displaying fine art.",
      outcome:
        "They customize the North Crown Penthouse with museum-grade track lighting and a private rooftop dining pavilion.",
    },
  },
  {
    id: 5,
    route: "/#visit",
    city: "Pune",
    projectType: "Residential",
    eyebrow: "#05 · Zenith Infra Greenbelt",
    title: "Emerald",
    subtitle: "Terraces",
    label: "Emerald Terraces",
    image: "/images/zenith/biophilic-terraces.jpg",
    alt: "Emerald Terraces",
    rating: 4.9,
    chef: "Biophilic Living",
    kitchen: "Koregaon Park, Pune · 72% Open Greens",
    description:
      "Biophilic stepped residences wrapped in living vertical gardens, rainwater lagoons, and shaded pedestrian trails in Pune.",
    likes: 2110,
    ingredients: ["Vertical Gardens", "Zero-Carbon Ready", "Walking Trails", "Solar Roof"],
    accent: "#1e4d40",
    headline: "Living architecture where every balcony is a thriving private garden and clean air is built into the blueprint.",
    flowTitle: "Sustainable Community Living",
    flowNodes: [
      { step: "01", label: "Orientation Match", detail: "Select garden-court or canopy-view terraces" },
      { step: "02", label: "Planter Curation", detail: "Choose native flowering or culinary terrace flora" },
      { step: "03", label: "Net-Zero Systems", detail: "Greywater recycling & rooftop solar microgrid" },
      { step: "04", label: "Community Life", detail: "Organic farmers' plaza & forest jogging loop" },
    ],
    graphTitle: "Sustainability & Wellness Score",
    graphBars: [
      { label: "Open Green Cover", value: 95, note: "72% permeable landscape & tree canopy" },
      { label: "Water Circularity", value: 93, note: "100% rainwater & greywater reuse" },
      { label: "Passive Cooling", value: 90, note: "4°C cooler microclimate vs city average" },
    ],
    pointers: [
      {
        title: "Self-Irrigating Terrace Planters",
        summary:
          "Every residence includes deep-soil terrace planters connected to an automated, moisture-sensing drip irrigation loop.",
      },
      {
        title: "1.8 km Car-Free Forest Trail",
        summary:
          "Elevated boardwalks and shaded running paths weave through 1,200+ mature native trees across the masterplan.",
      },
      {
        title: "Solar Microgrid & Net Metering",
        summary:
          "Common-area lighting, EV chargers, and water pumps run on clean rooftop solar, lowering monthly HOA charges.",
      },
      {
        title: "Non-Toxic Low-VOC Interiors",
        summary:
          "Built exclusively with low-VOC paints, FSC-certified timber, and natural stone for healthier indoor air quality.",
      },
    ],
    useCase: {
      scenario:
        "Young parents wanting a nature-rich neighborhood where children can walk and cycle safely without crossing traffic.",
      outcome:
        "They move into Emerald Terraces, gaining daily access to car-free parks, outdoor amphitheaters, and a 4°C cooler microclimate.",
    },
  },
  {
    id: 6,
    route: "/#visit",
    city: "Pune",
    projectType: "Business Hub & Club",
    eyebrow: "#06 · Zenith Infra Hospitality",
    title: "The Zenith",
    subtitle: "Sky Club",
    label: "The Zenith Sky Club",
    image: "/images/zenith/sky-clubhouse.jpg",
    alt: "The Zenith Sky Club",
    rating: 4.9,
    chef: "Lifestyle & Club",
    kitchen: "Baner & Koregaon Park, Pune · Level 40",
    description:
      "A 45,000 sq. ft. elevated residents' club in Hyderabad featuring a heated infinity pool, hydrotherapy spa, private cinema, and co-work lounge.",
    likes: 2340,
    ingredients: ["Infinity Pool", "Spa & Sauna", "Private Cinema", "Co-Work Lounge"],
    accent: "#881337",
    headline: "Five-star hospitality woven into everyday residential life—40 floors above the city bustle.",
    flowTitle: "Resident Club Experience",
    flowNodes: [
      { step: "01", label: "Digital Key", detail: "Seamless resident app entry to all club zones" },
      { step: "02", label: "Work & Host", detail: "Book soundproof boardrooms or private dining" },
      { step: "03", label: "Train & Recover", detail: "Technogym studio, lap pool & thermal spa" },
      { step: "04", label: "Evening Socials", detail: "Curated wine tastings & rooftop screenings" },
    ],
    graphTitle: "Resident Lifestyle Engagement",
    graphBars: [
      { label: "Amenity Utilization", value: 94, note: "45,000 sq. ft. across 3 club levels" },
      { label: "Wellness Facilities", value: 96, note: "Olympic lap pool, spa & Pilates studio" },
      { label: "Hospitality Rating", value: 95, note: "Managed by trained concierge professionals" },
    ],
    pointers: [
      {
        title: "Heated Rooftop Infinity Lap Pool",
        summary:
          "Swim year-round under open skies with temperature-controlled lanes, poolside cabanas, and skyline sunset views.",
      },
      {
        title: "Executive Co-Working & Podcast Suites",
        summary:
          "Acoustic-treated private offices, high-speed fiber, and bookable boardrooms for effortless remote leadership.",
      },
      {
        title: "Private Screening Room & Chef's Table",
        summary:
          "Host milestone celebrations in a 24-seat Dolby Atmos cinema or reserve the private dining salon with guest chefs.",
      },
      {
        title: "Holistic Recovery & Spa Pavilion",
        summary:
          "Infrared saunas, cold-plunge pools, and Ayurvedic therapy suites exclusively for Zenith Infra residents.",
      },
    ],
    useCase: {
      scenario:
        "A remote-first entrepreneur who wants resort-grade fitness, quiet executive meeting rooms, and private entertaining spaces in one building.",
      outcome:
        "They use The Zenith Sky Club daily for morning swims, afternoon investor calls, and weekend family screenings.",
    },
  },
  {
    id: 7,
    route: "/#visit",
    city: "Navi Mumbai",
    projectType: "Smart Township",
    eyebrow: "#07 · Zenith Infra Townships",
    title: "Aero City",
    subtitle: "Integrated Hub",
    label: "Aero City Integrated Hub",
    image: "/images/zenith/commercial-tower.jpg",
    alt: "Aero City Integrated Hub",
    rating: 4.8,
    chef: "Urban Townships",
    kitchen: "Navi Mumbai (NMIA) · 120-Acre Masterplan",
    description:
      "A 120-acre mixed-use smart township near Navi Mumbai International Airport and Atal Setu, combining homes, offices, and high-street retail.",
    likes: 1890,
    ingredients: ["120-Acre Plan", "Mixed-Use", "Airport Link", "Smart Grid"],
    accent: "#1e293b",
    headline: "Walk-to-work urbanism engineered around high-speed transit, retail promenades, and civic green spaces.",
    flowTitle: "Masterplan Investment Cycle",
    flowNodes: [
      { step: "01", label: "Zone Selection", detail: "Residential towers, retail high-street or offices" },
      { step: "02", label: "Infra Readiness", detail: "Underground utilities, smart roads & fiber" },
      { step: "03", label: "Phased Growth", detail: "Value uplift as commercial & retail phases open" },
      { step: "04", label: "Rental Yield", detail: "High corporate tenant demand near airport hub" },
    ],
    graphTitle: "Township Growth Indicators",
    graphBars: [
      { label: "Rental Yield Potential", value: 93, note: "Strong corporate & aviation corridor demand" },
      { label: "Walkability Index", value: 91, note: "5-minute walk to retail, schools & transit" },
      { label: "Infrastructure Resilience", value: 95, note: "Underground utility tunnels & flood-proof drainage" },
    ],
    pointers: [
      {
        title: "15-Minute Neighborhood Blueprint",
        summary:
          "Homes, offices, international schools, healthcare clinics, and high-street dining are all connected by shaded walkways.",
      },
      {
        title: "High-Yield Commercial & Retail Strip",
        summary:
          "Ground-level retail plazas capture steady footfall from 18,000+ daily office professionals and residents.",
      },
      {
        title: "Smart Mobility & Autonomous Ready",
        summary:
          "Dedicated EV shuttle loops, intelligent traffic signaling, and seamless metro-station integration.",
      },
      {
        title: "Institutional-Grade Maintenance",
        summary:
          "24/7 command center monitoring water quality, solar power distribution, and perimeter security.",
      },
    ],
    useCase: {
      scenario:
        "A portfolio investor balancing steady commercial rental income with long-term residential land appreciation.",
      outcome:
        "They diversify across a retail high-street unit and a 3 BHK residence in Aero City—capturing dual-engine growth.",
    },
  },
  {
    id: 8,
    route: "/#visit",
    city: "Navi Mumbai",
    projectType: "Office & Business Hub",
    eyebrow: "#08 · Zenith Infra Commercial",
    title: "Vashi & Belapur",
    subtitle: "Corporate Suites",
    label: "Vashi & Belapur Corporate Suites",
    image: "/images/zenith/skyline-residences.jpg",
    alt: "Vashi & Belapur Corporate Suites",
    rating: 4.9,
    chef: "Commercial Hub",
    kitchen: "Palm Beach Road, Navi Mumbai · Ready 2026",
    description:
      "Architectural double-height lofts and executive residences in India's International Financial Services Centre with district cooling.",
    likes: 1750,
    ingredients: ["Loft Ceilings", "Arts District", "Boutique Scale", "Rooftop Café"],
    accent: "#5a32fa",
    headline: "Architectural character meets modern structural precision in the city's most vibrant cultural neighborhood.",
    flowTitle: "Boutique Loft Experience",
    flowNodes: [
      { step: "01", label: "Studio Tour", detail: "Explore double-height loft & mezzanine layouts" },
      { step: "02", label: "Mezzanine Plan", detail: "Configure home studio, library or guest suite" },
      { step: "03", label: "Craft Detailing", detail: "Exposed architectural concrete & warm oak" },
      { step: "04", label: "Neighborhood Life", detail: "Step out to galleries, cafés & bookshops" },
    ],
    graphTitle: "Boutique Living Appeal",
    graphBars: [
      { label: "Architectural Character", value: 96, note: "Double-height volumes & mezzanine lofts" },
      { label: "Cultural Walkability", value: 95, note: "Heart of galleries, dining & theaters" },
      { label: "Community Intimacy", value: 92, note: "Only 48 bespoke loft residences" },
    ],
    pointers: [
      {
        title: "Double-Height Mezzanine Volumes",
        summary:
          "18-foot living spaces flood deep interiors with natural north light, ideal for creative professionals and collectors.",
      },
      {
        title: "Acoustic Double-Glazed Facades",
        summary:
          "Enjoy the energy of the Arts District at street level while preserving library-quiet calm inside your loft.",
      },
      {
        title: "Curated Ground-Floor Artisans",
        summary:
          "Specialty coffee roasters, design bookstores, and an independent art gallery anchor the building's street frontage.",
      },
      {
        title: "Private Rooftop Conservatory",
        summary:
          "A glass-enclosed rooftop garden lounge for resident gatherings across all seasons.",
      },
    ],
    useCase: {
      scenario:
        "An architectural designer seeking a live-work loft with inspiring vertical volume in a walkable cultural district.",
      outcome:
        "They choose a corner mezzanine loft at Old Quarter—combining a sunlit design studio downstairs with a private sanctuary above.",
    },
  },
];
