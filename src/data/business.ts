export type ServiceKey =
  | 'Building Construction'
  | 'Basement Waterproofing'
  | 'Bathroom Remodelling'
  | 'Other';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  scope: string;
  inquiryValue: ServiceKey;
  icon: 'building' | 'droplets' | 'bath' | 'wrench';
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  metric?: string;
}

export type ProjectFilter = 'All' | 'Completed' | 'Ongoing' | 'Waterproofing & Remodel';

export interface ProjectItem {
  id: string;
  title: string;
  label: string;
  location: string;
  category: Exclude<ProjectFilter, 'All'>;
  service: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  area: string;
  projectType: string;
  quote: string;
  rating: number;
}

export const BUSINESS = {
  name: 'SD Construction & Infra Developers',
  shortName: 'SD CONSTRUCTION',
  category: 'Real Estate Builders & Construction Company',
  rating: 5.0,
  reviewCount: 22,
  address: 'Hajma Chowk, opposite Mithila complex, Mogalpura, Laheriasarai, Darbhanga, Bihar 846001',
  shortAddress: 'Hajma Chowk, Laheriasarai, Darbhanga, Bihar 846001',
  hoursShort: 'Open · Closes 8:00 PM',
  hoursFull: 'Open daily, closes at 8:00 PM',
  phoneDisplay: '+9108930454484',
  phoneTel: '+918930454484',
  whatsappDigits: '918930454484',
  mapQuery: 'Hajma Chowk, opposite Mithila complex, Mogalpura, Laheriasarai, Darbhanga, Bihar 846001',
  heroImage: '/src/assets/images/hero_modern_building_1797743370281.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'building-construction',
    number: '01.',
    title: 'Building Construction',
    description: 'Residential homes, commercial buildings, and turnkey projects built with verified structural engineering and durable materials.',
    scope: 'RCC framing · Turnkey handover · Site supervision',
    inquiryValue: 'Building Construction',
    icon: 'building',
  },
  {
    id: 'basement-waterproofing',
    number: '02.',
    title: 'Basement Waterproofing',
    description: 'Long-lasting damp-proofing and leak protection designed to keep foundations, basements, and lower floors completely dry through monsoons.',
    scope: 'Foundation sealing · Membrane coating · Seepage repair',
    inquiryValue: 'Basement Waterproofing',
    icon: 'droplets',
  },
  {
    id: 'bathroom-remodelling',
    number: '03.',
    title: 'Bathroom Remodelling',
    description: 'Modern fittings, precision tiling, concealed plumbing, and complete renovation that turns dated bathrooms into clean, practical spaces.',
    scope: 'Waterproof tiling · Modern sanitaryware · Plumbing',
    inquiryValue: 'Bathroom Remodelling',
    icon: 'bath',
  },
  {
    id: 'renovation-repair',
    number: '04.',
    title: 'Renovation & Repair',
    description: 'Structural repairs, exterior and interior plastering, damp wall treatment, and dependable home upgrades tailored to your building.',
    scope: 'Structural repair · Plastering · Home upgrades',
    inquiryValue: 'Other',
    icon: 'wrench',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'satisfaction',
    metric: '5.0 ★',
    title: 'Customer Satisfaction',
    description: 'Rated 5.0 out of 5 across 22 Google Reviews from homeowners and commercial clients.',
  },
  {
    id: 'materials',
    metric: 'RCC',
    title: 'Quality Materials & Strong Build',
    description: 'Trusted cement, reinforcement steel, and waterproofing chemicals applied to standard mix ratios.',
  },
  {
    id: 'timely',
    metric: 'On Time',
    title: 'Timely Project Completion',
    description: 'Clear stage-wise schedules and daily site supervision keep construction moving without guesswork.',
  },
  {
    id: 'local',
    metric: '846001',
    title: 'Local Experts in Laheriasarai, Darbhanga',
    description: 'Deep familiarity with local soil, drainage, climate, and building requirements across Darbhanga.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'residential-house',
    title: 'Modern Residential House Exterior',
    label: 'Completed Project — Darbhanga',
    location: 'Laheriasarai, Darbhanga',
    category: 'Completed',
    service: 'Building Construction',
    summary: 'Complete G+2 residential home construction including RCC structure, exterior elevation plastering, glass balcony railings, and compound finishing.',
    highlights: ['3-story reinforced concrete frame', 'Weather-resistant exterior coating', 'Delivered on agreed timeline'],
    image: '/src/assets/images/project_residential_exterior_1797743368810.jpg',
    imageAlt: 'Completed three-story modern residential house exterior with glass balconies and paved entrance',
  },
  {
    id: 'ongoing-site',
    title: 'Ongoing RCC Construction Site',
    label: 'Ongoing Site — Darbhanga',
    location: 'Mogalpura, Laheriasarai',
    category: 'Ongoing',
    service: 'Building Construction',
    summary: 'Active commercial and residential multi-floor RCC structure with full steel scaffolding, formwork inspection, and organized material staging.',
    highlights: ['Engineered slab casting', 'Organized safety scaffolding', 'Daily quality checks'],
    image: '/src/assets/images/project_construction_site_1797743370258.jpg',
    imageAlt: 'Active reinforced concrete building construction site with scaffolding and slab formwork',
  },
  {
    id: 'bathroom-remodel',
    title: 'Contemporary Bathroom Remodel',
    label: 'Completed Project — Darbhanga',
    location: 'Laheriasarai, Darbhanga',
    category: 'Waterproofing & Remodel',
    service: 'Bathroom Remodelling',
    summary: 'Full bathroom tear-down and upgrade featuring waterproof substrate prep, large-format matte gray tiling, frameless shower partition, and modern fittings.',
    highlights: ['Sub-tile moisture sealing', 'Concealed plumbing & rain shower', 'Clean floating vanity install'],
    image: '/src/assets/images/project_bathroom_remodel_1797743371137.jpg',
    imageAlt: 'Remodeled modern bathroom with gray stone wall tiles, glass shower enclosure, and backlit mirror',
  },
  {
    id: 'waterproofing-work',
    title: 'Basement Waterproofing Work',
    label: 'Completed Project — Darbhanga',
    location: 'Darbhanga, Bihar',
    category: 'Waterproofing & Remodel',
    service: 'Basement Waterproofing',
    summary: 'Protective elastomeric waterproof membrane applied over reinforced concrete basement walls and floor junctions with integrated perimeter drainage.',
    highlights: ['Multi-coat elastomeric membrane', 'Sealed wall-to-floor cold joints', 'Monsoon seepage protection'],
    image: '/src/assets/images/project_basement_waterproofing_1797743370781.jpg',
    imageAlt: 'Technician applying dark elastomeric waterproof membrane coating to a concrete basement wall',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Kumar',
    area: 'Laheriasarai, Darbhanga',
    projectType: 'Building Construction',
    rating: 5,
    quote: 'Honest pricing from day one and zero hidden charges. The concrete work, brickwork, and finishing on our home are solid, and the team kept us updated at every stage.',
  },
  {
    id: 'rev-2',
    author: 'Anil Jha',
    area: 'Mogalpura, Darbhanga',
    projectType: 'Basement Waterproofing',
    rating: 5,
    quote: 'We struggled with basement dampness every monsoon until SD Construction sealed the walls properly. Two rainy seasons later, the lower floor is completely dry.',
  },
  {
    id: 'rev-3',
    author: 'Priya Mishra',
    area: 'Darbhanga',
    projectType: 'Bathroom Remodelling',
    rating: 5,
    quote: 'Clean workmanship and timely handover. They replaced all old plumbing, waterproofed the floor, and finished the tiling and fittings exactly as promised.',
  },
];
