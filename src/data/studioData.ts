/**
 * Editable Studio Configuration & Portfolio Content
 * -----------------------------------------------------------------------------
 * Edit constants below to customize the studio name, designer profile,
 * projects, services, process steps, testimonials, and contact details
 * without modifying any UI or 3D components.
 */

export interface ProjectMaterialSwatch {
  name: string;
  origin: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Living Room' | 'Bedroom' | 'Kitchen' | 'Office' | 'Hospitality' | 'Restaurant';
  location: string;
  year: string;
  areaSqFt: number;
  style: string;
  materials: string[];
  materialSwatches: ProjectMaterialSwatch[];
  shortStory: string;
  architecturalChallenge: string;
  beforeNotes: string;
  afterNotes: string;
  // Swap with your own high-resolution photography URLs when ready
  imageUrl: string;
  roomPreset: {
    wallColor: string;
    floorTone: 'oak' | 'travertine' | 'terrazzo' | 'concrete';
    accentColor: string;
    furnitureColor: string;
    layoutType: 'living' | 'bedroom' | 'kitchen' | 'office' | 'lobby' | 'restaurant';
  };
}

export interface WalkthroughRoom {
  id: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  description: string;
  hotspotLabel: string;
  hotspotDetail: string;
  hotspotPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  previewObject: 'armchair' | 'pendant' | 'basin' | 'vessel' | 'elevation';
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  projectRef: string;
  location: string;
}

export interface StudioMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

// =============================================================================
// BRAND IDENTITY (Editable Constants)
// =============================================================================
export const STUDIO_CONFIG = {
  // Replace "[STUDIO NAME]" here — updates loader, header, metadata, and moodboard export
  studioName: 'Atelier Solenne',
  tagline: 'Spaces that feel like you.',
  subTagline:
    'Quiet luxury interior architecture shaped by raw travertine, unlacquered brass, and disciplined natural light.',
  designerName: 'Clara Vance',
  designerRole: 'Principal & Founder',
  city: 'Milan & Zurich',
  foundedYear: 2014,
  philosophy:
    'We design interiors that slow the pulse of a room. By pairing honest mineral textures with measured proportions and daylight choreography, every residence and hospitality space ages with quiet grace rather than fleeting ornament.',
  portraitCaption: 'Clara Vance reviewing Roman travertine & Belgian flax samples in the Milan atelier.',
};

export const STUDIO_METRICS: StudioMetric[] = [
  { id: 'projects', label: 'Completed Commissions', value: 64, suffix: '+' },
  { id: 'years', label: 'Years in Practice', value: 12, suffix: '' },
  { id: 'cities', label: 'Cities Worldwide', value: 14, suffix: '' },
  { id: 'awards', label: 'Architectural Honors', value: 19, suffix: '' },
];

// =============================================================================
// SCROLL-DRIVEN 3D APARTMENT WALKTHROUGH
// =============================================================================
export const WALKTHROUGH_ROOMS: WalkthroughRoom[] = [
  {
    id: 'living',
    indexLabel: '01',
    name: 'Living Pavilion',
    subtitle: 'Daylight Choreography & Tactile Boucle',
    description:
      'An expansive north-east salon anchored by a curved Belgian boucle sofa and low-profile travertine plinths that leave sightlines open to the arched garden aperture.',
    hotspotLabel: 'Italian travertine coffee table, 2023',
    hotspotDetail: 'Hand-honed Tivoli quarry slab with recessed shadow-gap base',
    hotspotPosition: [0.3, 0.72, 0.45],
    cameraPosition: [3.2, 2.05, 4.4],
    cameraTarget: [0, 0.85, 0],
  },
  {
    id: 'dining',
    indexLabel: '02',
    name: 'Dining Gallery',
    subtitle: 'Smoked Oak & Brushed Brass Rituals',
    description:
      'Flowing effortlessly from the salon, a monolithic fumed oak dining table sits beneath a floating alabaster and brass linear pendant tuned for evening warmth.',
    hotspotLabel: 'Monolithic smoked oak dining table, 2024',
    hotspotDetail: 'Quarter-sawn European oak finished in matte organic oil',
    hotspotPosition: [6.4, 0.95, -0.35],
    cameraPosition: [7.6, 2.0, 3.6],
    cameraTarget: [6.2, 0.95, -0.4],
  },
  {
    id: 'bedroom',
    indexLabel: '03',
    name: 'Primary Sanctuary',
    subtitle: 'Limewash Acoustics & Flax Linen',
    description:
      'Mineral limewash plaster softens afternoon glare across a custom walnut platform bed, flanked by raw stone bedside monoliths and linen drapery.',
    hotspotLabel: 'Mineral limewash alcove & walnut bed, 2024',
    hotspotDetail: 'Breathable slaked-lime finish over acoustic timber framing',
    hotspotPosition: [12.5, 1.05, -0.2],
    cameraPosition: [13.2, 1.9, 3.8],
    cameraTarget: [12.4, 0.85, -0.3],
  },
  {
    id: 'study',
    indexLabel: '04',
    name: 'Private Study',
    subtitle: 'Quiet Concentration & Monograph Library',
    description:
      'Framed in floor-to-ceiling walnut millwork and dark espresso stone, the study balances acoustic stillness with a cantilevered travertine writing desk.',
    hotspotLabel: 'Cantilevered travertine writing desk, 2025',
    hotspotDetail: 'Integrated brass cable channel with saddle-leather blotter',
    hotspotPosition: [18.5, 0.98, -0.25],
    cameraPosition: [19.4, 1.95, 3.7],
    cameraTarget: [18.4, 0.9, -0.3],
  },
];

// =============================================================================
// SELECTED WORKS (6 Sample Projects)
// =============================================================================
export const PROJECTS: ProjectItem[] = [
  {
    id: 'travertine-pavilion',
    title: 'The Travertine Pavilion',
    category: 'Living Room',
    location: 'Lake Como, Italy',
    year: '2025',
    areaSqFt: 2450,
    style: 'Warm Minimalism',
    materials: ['Roman Travertine', 'Ivory Boucle', 'European Oak', 'Limewash Plaster'],
    materialSwatches: [
      { name: 'Limewash Ivory', origin: 'Veneto', hex: '#EDE6DB' },
      { name: 'Honed Travertine', origin: 'Tivoli', hex: '#D8CBB8' },
      { name: 'Woven Boucle', origin: 'Belgium', hex: '#F3EEE6' },
      { name: 'Brushed Brass', origin: 'Milan', hex: '#B08D57' },
    ],
    shortStory:
      'Designed as a serene lakeside retreat, this salon strips away decorative partition walls so afternoon sunlight grazes curved plaster reveals and raw stone furniture.',
    architecturalChallenge:
      'A compartmentalized 1970s villa floor plan blocked natural cross-ventilation and lake views.',
    beforeNotes: 'Compartmentalized plasterboard partitions, dated terracotta tile, low acoustic ceiling.',
    afterNotes: 'Continuous arched apertures, honed Roman travertine hearth, wide-plank oiled oak.',
    imageUrl: '/src/assets/images/project_living_travertine_1796720742701.jpg',
    roomPreset: {
      wallColor: '#EDE6DB',
      floorTone: 'oak',
      accentColor: '#B08D57',
      furnitureColor: '#F3EEE6',
      layoutType: 'living',
    },
  },
  {
    id: 'rue-de-varenne-suite',
    title: 'Rue de Varenne Suite',
    category: 'Bedroom',
    location: 'Paris, France',
    year: '2024',
    areaSqFt: 1180,
    style: 'Quiet Parisian Modern',
    materials: ['Smoked Oak', 'Belgian Flax Linen', 'Raw Limestone', 'Aged Brass'],
    materialSwatches: [
      { name: 'Chalk Plaster', origin: 'Loire', hex: '#E8E0D4' },
      { name: 'Smoked Oak', origin: 'Burgundy', hex: '#4A3A2E' },
      { name: 'Oatmeal Flax', origin: 'Flanders', hex: '#D7CBB9' },
      { name: 'Aged Brass', origin: 'Lyon', hex: '#9E7E4E' },
    ],
    shortStory:
      'Inside a 19th-century Haussmann residence, we introduced raw split-face limestone plinths and unbleached Belgian linen to hush street noise into restorative stillness.',
    architecturalChallenge:
      'Preserving heritage ceiling moldings while introducing hidden acoustic insulation and radiant climate control.',
    beforeNotes: 'Heavy floral damask wallcoverings, glossy synthetic carpet, harsh overhead spotlights.',
    afterNotes: 'Breathable mineral plaster, split-stone bedside blocks, custom dimmer-tuned brass sconces.',
    imageUrl: '/src/assets/images/project_bedroom_linen_1796720744422.jpg',
    roomPreset: {
      wallColor: '#E5DDD0',
      floorTone: 'oak',
      accentColor: '#9E7E4E',
      furnitureColor: '#D7CBB9',
      layoutType: 'bedroom',
    },
  },
  {
    id: 'atelier-monolith-kitchen',
    title: 'Atelier Monolith Kitchen',
    category: 'Kitchen',
    location: 'Zurich, Switzerland',
    year: '2025',
    areaSqFt: 940,
    style: 'Sculptural Architectural',
    materials: ['Calacatta Viola Marble', 'Fluted Walnut', 'Unlacquered Brass', 'Honed Travertine'],
    materialSwatches: [
      { name: 'Calacatta Viola', origin: 'Carrara', hex: '#E4DCD7' },
      { name: 'Fluted Walnut', origin: 'Ticino', hex: '#5C4332' },
      { name: 'Travertine Vein', origin: 'Tivoli', hex: '#CFC2B0' },
      { name: 'Unlacquered Brass', origin: 'Zurich', hex: '#B08D57' },
    ],
    shortStory:
      'Conceived as an inhabited stone sculpture beneath a generous roof lantern, the island anchors daily gathering without revealing a single utilitarian appliance.',
    architecturalChallenge:
      'Concealing full professional culinary ventilation and storage within a heritage attic roof slope.',
    beforeNotes: 'Narrow galley layout with sterile white laminate cabinets and poor daylight reach.',
    afterNotes: 'Book-matched Calacatta Viola monolith island, fluted walnut pocket-door pantry, skylight.',
    imageUrl: '/src/assets/images/project_kitchen_monolith_1796720744679.jpg',
    roomPreset: {
      wallColor: '#EAE3D8',
      floorTone: 'travertine',
      accentColor: '#B08D57',
      furnitureColor: '#5C4332',
      layoutType: 'kitchen',
    },
  },
  {
    id: 'kensington-private-study',
    title: 'Kensington Private Study',
    category: 'Office',
    location: 'London, United Kingdom',
    year: '2024',
    areaSqFt: 680,
    style: 'Tactile Monastic',
    materials: ['Dark Espresso Oak', 'Honed Travertine', 'Saddle Leather', 'Brushed Bronze'],
    materialSwatches: [
      { name: 'Warm Chalk', origin: 'Cotswolds', hex: '#EAE4DA' },
      { name: 'Espresso Oak', origin: 'Sussex', hex: '#2A211B' },
      { name: 'Cognac Leather', origin: 'Tuscany', hex: '#8F5838' },
      { name: 'Brushed Bronze', origin: 'London', hex: '#7A6146' },
    ],
    shortStory:
      'A collector’s library and executive workspace crafted around floor-to-ceiling espresso oak joinery, warm saddle leather, and filtered courtyard greenery.',
    architecturalChallenge:
      'Accommodating over 1,800 art monographs and acoustic teleconferencing inside a compact garden-level room.',
    beforeNotes: 'Echoing concrete shell with exposed ductwork and imbalanced north-facing glare.',
    afterNotes: 'Recessed walnut library bays, travertine desk slab, steel-framed garden doors.',
    imageUrl: '/src/assets/images/project_office_study_1796720745156.jpg',
    roomPreset: {
      wallColor: '#EAE4DA',
      floorTone: 'oak',
      accentColor: '#8F5838',
      furnitureColor: '#2A211B',
      layoutType: 'office',
    },
  },
  {
    id: 'hotel-laube-lobby',
    title: "Hotel L'Aube Lobby",
    category: 'Hospitality',
    location: 'Provence, France',
    year: '2025',
    areaSqFt: 4200,
    style: 'Mediterranean Brutalism',
    materials: ['Carved Limestone', 'Venetian Terrazzo', 'Muted Olive Wool', 'Curved Boucle'],
    materialSwatches: [
      { name: 'Lime Stonewash', origin: 'Luberon', hex: '#DDD3C3' },
      { name: 'Venetian Terrazzo', origin: 'Venice', hex: '#C7BDAE' },
      { name: 'Olive Acoustic Wool', origin: 'Arles', hex: '#6B705C' },
      { name: 'Burnished Brass', origin: 'Milan', hex: '#B08D57' },
    ],
    shortStory:
      'Monumental load-bearing stone arches choreograph arrival into a quiet sanctuary where guests check in at a curved travertine and brass monolith.',
    architecturalChallenge:
      'Transforming a former 18th-century stone barn into a hushed 28-key boutique hotel arrival hall.',
    beforeNotes: 'Uninsulated raw masonry vaults with uneven cobble floors and zero acoustic control.',
    afterNotes: 'Bespoke olive wool acoustic ribs, poured terrazzo floor, serene serpentine sofa.',
    imageUrl: '/src/assets/images/project_hotel_lobby_1796720744545.jpg',
    roomPreset: {
      wallColor: '#DDD3C3',
      floorTone: 'terrazzo',
      accentColor: '#6B705C',
      furnitureColor: '#F2EDE4',
      layoutType: 'lobby',
    },
  },
  {
    id: 'osteria-chiaroscuro',
    title: 'Osteria Chiaroscuro',
    category: 'Restaurant',
    location: 'Milan, Italy',
    year: '2024',
    areaSqFt: 3100,
    style: 'Warm Dusk Hospitality',
    materials: ['Ochre Lime Plaster', 'Olive Velvet', 'Espresso Timber', 'Hammered Brass'],
    materialSwatches: [
      { name: 'Ochre Vault Plaster', origin: 'Bergamo', hex: '#C7AD8B' },
      { name: 'Olive Velvet', origin: 'Como', hex: '#59604B' },
      { name: 'Espresso Timber', origin: 'Friuli', hex: '#2A211B' },
      { name: 'Hammered Brass', origin: 'Milan', hex: '#B08D57' },
    ],
    shortStory:
      'Beneath vaulted plaster ceilings, indirect hammered brass wall washers bathe olive velvet banquettes and raw linen tabletops in an intimate candlelit glow.',
    architecturalChallenge:
      'Achieving subterranean acoustic warmth and dramatic evening lighting without glare on glassware.',
    beforeNotes: 'Bright fluorescent trattoria interior with tiled walls and harsh acoustic reverberation.',
    afterNotes: 'Sound-absorbing lime vaults, 2400K indirect brass sconces, travertine wine bar.',
    imageUrl: '/src/assets/images/project_restaurant_osteria_1796720748133.jpg',
    roomPreset: {
      wallColor: '#C7AD8B',
      floorTone: 'concrete',
      accentColor: '#B08D57',
      furnitureColor: '#59604B',
      layoutType: 'restaurant',
    },
  },
];

// =============================================================================
// SERVICES (Hover reveals floating 3D object preview)
// =============================================================================
export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Architecture & Interiors',
    summary:
      'Full-scope spatial reconfiguration, bespoke millwork, and tactile material curation for private villas, penthouses, and country retreats.',
    deliverables: ['Architectural space planning', 'Custom joinery & stonework', 'Lighting & acoustic design'],
    timeline: '6 – 14 Months',
    previewObject: 'armchair',
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial & Private Studios',
    summary:
      'Calm, museum-grade workspaces, flagship galleries, and executive ateliers engineered for focus, acoustics, and material permanence.',
    deliverables: ['Brand-aligned spatial identity', 'Acoustic zoning & millwork', 'Custom stone desks & tables'],
    timeline: '4 – 9 Months',
    previewObject: 'elevation',
  },
  {
    id: 'hospitality',
    number: '03',
    title: 'Boutique Hospitality & Dining',
    summary:
      'Atmospheric hotels, tasting rooms, and intimate restaurants where lighting choreography and patina-rich materials shape guest memory.',
    deliverables: ['Guest journey choreography', 'Custom FF&E & bar monoliths', '2400K–3000K mood lighting'],
    timeline: '8 – 18 Months',
    previewObject: 'pendant',
  },
  {
    id: 'styling',
    number: '04',
    title: 'Styling, Art & Collectible Decor',
    summary:
      'Final-layer curation of vintage European furniture, contemporary ceramics, woven textiles, and museum-quality artworks.',
    deliverables: ['Collectible furniture sourcing', 'Bespoke drapery & rugs', 'Gallery wall & object curation'],
    timeline: '6 – 12 Weeks',
    previewObject: 'vessel',
  },
  {
    id: 'turnkey',
    number: '05',
    title: 'Turnkey Execution & Site Supervision',
    summary:
      'Single-point accountability from quarry slab selection and artisan fabrication through on-site installation and final white-glove handover.',
    deliverables: ['Quarry & millwork supervision', 'Procurement & customs logistics', 'White-glove styling handover'],
    timeline: 'End-to-End',
    previewObject: 'basin',
  },
];

// =============================================================================
// PROCESS TIMELINE (Synced with self-building 3D floor plan)
// =============================================================================
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    stepNumber: '01',
    title: 'Discover',
    duration: 'Weeks 1 – 3',
    description:
      'We survey the site’s natural light trajectory, structural bones, and your daily rituals—establishing spatial priorities and budget parameters.',
    deliverable: 'Site survey, daylight study & project brief',
  },
  {
    id: 'concept',
    stepNumber: '02',
    title: 'Concept',
    duration: 'Weeks 4 – 7',
    description:
      'Perimeter walls and architectural volumes take shape alongside physical travertine, oak, linen, and brass palettes you can touch.',
    deliverable: 'Spatial zoning plan & physical material box',
  },
  {
    id: 'development',
    stepNumber: '03',
    title: 'Design Development',
    duration: 'Weeks 8 – 14',
    description:
      'Every arch, recessed shadow gap, custom millwork elevation, and lighting circuit is drawn to millimeter precision for artisan bidding.',
    deliverable: 'Full construction drawings & bespoke FF&E schedule',
  },
  {
    id: 'execution',
    stepNumber: '04',
    title: 'Execution',
    duration: 'Months 4 – 10',
    description:
      'Stone masons, cabinetmakers, and plaster artisans bring the drawings to life under our weekly on-site supervision and quarry inspections.',
    deliverable: 'Site supervision, fabrication sign-offs & lighting aim',
  },
  {
    id: 'handover',
    stepNumber: '05',
    title: 'Handover',
    duration: 'Final 2 Weeks',
    description:
      'Bespoke furniture, woven rugs, linen drapery, and sculptural lighting are installed and tuned for daylight and evening serenity.',
    deliverable: 'Styled reveal, maintenance dossier & care guide',
  },
];

// =============================================================================
// TESTIMONIALS
// =============================================================================
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Before working with Clara, our lakeside villa felt fragmented and cold despite its views. Opening the arches and grounding the salon in honed travertine completely changed how our family gathers—every morning feels hushed and luminous.',
    clientName: 'Elena & Matteo Conti',
    clientRole: 'Private Residence Owners',
    projectRef: 'The Travertine Pavilion',
    location: 'Lake Como',
  },
  {
    id: 't2',
    quote:
      'Atelier Solenne transformed an echoing 18th-century stone barn into a sanctuary guests rarely want to leave. Our average dining dwell time rose organically and press features arrived within the first month of opening.',
    clientName: 'Laurent Moreau',
    clientRole: 'Managing Partner, Maison L’Aube',
    projectRef: "Hotel L'Aube Lobby",
    location: 'Provence',
  },
  {
    id: 't3',
    quote:
      'Their discipline around lighting temperature and bespoke joinery is unmatched. My Kensington study feels simultaneously monastic and deeply welcoming—the one room where hours pass effortlessly.',
    clientName: 'Julian Sterling',
    clientRole: 'Architectural Book Collector',
    projectRef: 'Kensington Private Study',
    location: 'London',
  },
];

// =============================================================================
// MATERIAL & MOOD LAB PRESETS
// =============================================================================
export const MOOD_LAB_WALLS = [
  { id: 'warm-ivory', name: 'Warm Ivory Limewash', hex: '#F0EAE0', pigment: 'Venetian Slaked Lime' },
  { id: 'travertine-putty', name: 'Travertine Putty', hex: '#DDD0BE', pigment: 'Raw Mineral Earth' },
  { id: 'muted-olive', name: 'Muted Sage Olive', hex: '#7A7F6B', pigment: 'Umbrian Green Earth' },
  { id: 'deep-espresso', name: 'Smoked Espresso', hex: '#3B3028', pigment: 'Charred Umber Plaster' },
] as const;

export const MOOD_LAB_FLOORS = [
  { id: 'oak', name: 'European Oak', hex: '#B99873', finish: 'Matte Brushed Oil' },
  { id: 'marble', name: 'Honed Travertine', hex: '#D8CBB8', finish: 'Unfilled Open-Pore' },
  { id: 'terrazzo', name: 'Venetian Terrazzo', hex: '#C4BCB0', finish: 'River Pebble Aggregate' },
  { id: 'concrete', name: 'Micro-Cement', hex: '#9A938A', finish: 'Troweled Satin Seal' },
] as const;

export const MOOD_LAB_FABRICS = [
  { id: 'ivory-boucle', name: 'Ivory Wool Boucle', hex: '#F3EDE3', weave: 'Heavy Belgian Loop' },
  { id: 'oatmeal-linen', name: 'Flax Oatmeal Linen', hex: '#CFC3B0', weave: 'Washed Belgian Flax' },
  { id: 'olive-velvet', name: 'Olive Mohair Velvet', hex: '#636954', weave: 'Dense Cut Pile' },
  { id: 'cognac-leather', name: 'Saddle Cognac', hex: '#8E5A3C', weave: 'Full-Grain Vegetable Tan' },
] as const;

export const MOOD_LAB_TEMPERATURES = [
  { id: '2700k', label: '2700K', name: 'Candlelit Dusk', kelvin: 2700 },
  { id: '3500k', label: '3500K', name: 'Warm Studio', kelvin: 3500 },
  { id: '4500k', label: '4500K', name: 'Gallery Neutral', kelvin: 4500 },
  { id: '5600k', label: '5600K', name: 'Morning Daylight', kelvin: 5600 },
] as const;

// =============================================================================
// CONTACT DETAILS
// =============================================================================
export const CONTACT_INFO = {
  headline: "Let's design your space",
  subtext:
    'We accept a limited number of residential and boutique hospitality commissions each year across Europe and North America.',
  email: 'studio@ateliersolenne.com',
  phoneDisplay: '+39 02 8945 2108',
  whatsappNumber: '390289452108',
  milanAddress: 'Via Solferino 18, 20121 Milano MI, Italy',
  zurichAddress: 'Talstrasse 65, 8001 Zürich, Switzerland',
  hours: 'Monday – Friday · 09:30 – 18:30 CET',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'Architectural Digest', href: 'https://architecturaldigest.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
};
