export type ProductCategory =
  | 'Oversized T-shirts'
  | 'Hoodies'
  | 'Jackets'
  | 'Outerwear'
  | 'Accessories';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'OS';

export interface SizeMeasurement {
  size: GarmentSize;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  sleeveOrInseamCm: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  gsmOrSpec: string;
  fitProfile: string;
  tag: 'Drop 04' | 'Limited Run' | 'Restocked';
  colorway: string;
  image: string;
  secondaryImage?: string;
  plateType: 'cargo' | 'cap' | 'tee' | 'hoodie' | 'jacket';
  description: string;
  craftNotes: string[];
  careInstructions: string;
  measurements: SizeMeasurement[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface CategoryShowcase {
  id: ProductCategory;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  campaignImage: string;
  count: number;
}

export interface LookbookEntry {
  id: string;
  handle: string;
  location: string;
  collectionLabel: string;
  caption: string;
  productId: string;
  heightCm: number;
  wornSize: GarmentSize;
  image: string;
}

export interface OrderRecord {
  orderNumber: string;
  status: 'Order Confirmed' | 'In Quality Check' | 'Dispatched';
  date: string;
  customerName: string;
  itemsSummary: string;
  total: number;
  carrier: string;
  estimatedDelivery: string;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const FREE_SHIPPING_THRESHOLD_INR = 2999;
export const STANDARD_SHIPPING_INR = 149;

export const CAMPAIGN_IMAGES = {
  heroPitlane: '/src/assets/images/hero_campaign_apex_1796153954687.jpg',
  heroMidnight: '/src/assets/images/hero_slide_midnight_run_1796160659638.jpg',
  heroStudio: '/src/assets/images/hero_slide_crimson_studio_1796160659936.jpg',
  studioStory: '/src/assets/images/editorial_studio_story_1796153956081.jpg',
  lookbookPortrait: '/src/assets/images/portrait_lookbook_editorial_1796160661520.jpg',
  teeBackView: '/src/assets/images/portrait_tee_backview_1796160661683.jpg',
};

export const HERO_SLIDES = [
  {
    id: 'slide-apex',
    collectionTitle: 'Drop 04 — Apex Syndicate',
    headline: 'Built for the Grid.\nCut for the Streets.',
    ctaLabel: 'Shop Now',
    targetCategory: 'All' as const,
    image: CAMPAIGN_IMAGES.heroPitlane,
    mobileObjectPos: 'object-[42%_center]',
  },
  {
    id: 'slide-midnight',
    collectionTitle: 'Capsule — Ink & Horsepower',
    headline: 'Midnight Deck.\nOriginal Halftones.',
    ctaLabel: 'Shop Now',
    targetCategory: 'Oversized T-shirts' as const,
    image: CAMPAIGN_IMAGES.heroMidnight,
    mobileObjectPos: 'object-[32%_center]',
  },
  {
    id: 'slide-studio',
    collectionTitle: 'Atelier — Pit Outerwear',
    headline: 'Structured Canvas.\nZero Compromise.',
    ctaLabel: 'Shop Now',
    targetCategory: 'Jackets' as const,
    image: CAMPAIGN_IMAGES.heroStudio,
    mobileObjectPos: 'object-[60%_center]',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'apex-88-tee',
    sku: 'OC-D04-T01',
    name: 'Apex 88 Halftone Tee',
    category: 'Oversized T-shirts',
    price: 1299,
    gsmOrSpec: '280 GSM Combed Cotton',
    fitProfile: 'Boxy Drop-Shoulder',
    tag: 'Drop 04',
    colorway: 'Obsidian Black / Crimson Ink',
    image: '/src/assets/images/shuffle_card_graphic_tee_1796198459643.jpg',
    secondaryImage: '/src/assets/images/portrait_tee_backview_1796160661683.jpg',
    plateType: 'tee',
    isNewArrival: true,
    isFeatured: true,
    description:
      'Cut from custom-milled 280 GSM ring-spun cotton jersey with a structured high-rib collar. Features original OFF CREST comic halftone formula artwork screen-printed in 8-layer discharge ink.',
    craftNotes: [
      '8-pass soft-hand discharge ink — zero cracking after wash',
      'Custom 2.6 cm thick ribbed crew collar that holds its shape',
      'Pre-shrunk enzyme finish for consistent drape from day one',
    ],
    careInstructions: 'Machine wash cold inside out at 30°C. Hang dry. Do not iron directly over ink.',
    measurements: [
      { size: 'S', chestCm: 112, lengthCm: 69, shoulderCm: 52, sleeveOrInseamCm: 22 },
      { size: 'M', chestCm: 118, lengthCm: 71, shoulderCm: 55, sleeveOrInseamCm: 23 },
      { size: 'L', chestCm: 124, lengthCm: 74, shoulderCm: 58, sleeveOrInseamCm: 24 },
      { size: 'XL', chestCm: 130, lengthCm: 76, shoulderCm: 61, sleeveOrInseamCm: 25 },
      { size: 'XXL', chestCm: 136, lengthCm: 79, shoulderCm: 64, sleeveOrInseamCm: 26 },
    ],
  },
  {
    id: 'drift-panel-tee',
    sku: 'OC-D04-T02',
    name: 'Drift Panel Washed Tee',
    category: 'Oversized T-shirts',
    price: 1499,
    gsmOrSpec: '280 GSM Mineral Washed',
    fitProfile: 'Boxy Drop-Shoulder',
    tag: 'Drop 04',
    colorway: 'Washed Charcoal / Crimson',
    image: '/src/assets/images/shuffle_card_washed_tee_1796198459892.jpg',
    secondaryImage: '/src/assets/images/portrait_lookbook_editorial_1796160661520.jpg',
    plateType: 'tee',
    isNewArrival: true,
    description:
      'Hand-inked three-act comic storyboard illustrated exclusively in-house by the OFF CREST art desk. Mineral-washed charcoal cotton gives every garment a subtle vintage track patina.',
    craftNotes: [
      'Original 3-panel manga & Western ink fusion illustration',
      'Woven hem tab and interior crimson neck-tape reinforcement',
      'Individual mineral-wash pigment process for unique tonal variation',
    ],
    careInstructions: 'Wash separately on cold cycle. Avoid bleach or tumble drying.',
    measurements: [
      { size: 'S', chestCm: 112, lengthCm: 69, shoulderCm: 52, sleeveOrInseamCm: 22 },
      { size: 'M', chestCm: 118, lengthCm: 71, shoulderCm: 55, sleeveOrInseamCm: 23 },
      { size: 'L', chestCm: 124, lengthCm: 74, shoulderCm: 58, sleeveOrInseamCm: 24 },
      { size: 'XL', chestCm: 130, lengthCm: 76, shoulderCm: 61, sleeveOrInseamCm: 25 },
      { size: 'XXL', chestCm: 136, lengthCm: 79, shoulderCm: 64, sleeveOrInseamCm: 26 },
    ],
  },
  {
    id: 'pitlane-460-hoodie',
    sku: 'OC-D04-H01',
    name: 'Pitlane 460 Boxy Hoodie',
    category: 'Hoodies',
    price: 3499,
    gsmOrSpec: '460 GSM French Terry',
    fitProfile: 'Boxy Cropped Hem',
    tag: 'Limited Run',
    colorway: 'Carbon Black / Crimson',
    image: '/src/assets/images/shuffle_card_boxy_hoodie_1796198461032.jpg',
    secondaryImage: '/src/assets/images/product_hoodie_turbo_1796153955098.jpg',
    plateType: 'hoodie',
    isNewArrival: true,
    isFeatured: true,
    description:
      'Engineered for structure without bulkiness. Double-layered self-fabric hood with zero drawstrings, high-density satin-stitch chest crest, and reinforced kangaroo pocket seams.',
    craftNotes: [
      '460 GSM 100% organic loopback French terry fleece',
      'Double-needle coverstitch construction across shoulders and armholes',
      'Heavy 520 GSM 2x2 rib cuffs and waist hem to hold boxy silhouette',
    ],
    careInstructions: 'Cold gentle wash inside out. Dry flat on rack to preserve heavy fleece shape.',
    measurements: [
      { size: 'S', chestCm: 120, lengthCm: 65, shoulderCm: 58, sleeveOrInseamCm: 59 },
      { size: 'M', chestCm: 126, lengthCm: 68, shoulderCm: 61, sleeveOrInseamCm: 60 },
      { size: 'L', chestCm: 132, lengthCm: 70, shoulderCm: 64, sleeveOrInseamCm: 62 },
      { size: 'XL', chestCm: 138, lengthCm: 73, shoulderCm: 67, sleeveOrInseamCm: 63 },
      { size: 'XXL', chestCm: 144, lengthCm: 75, shoulderCm: 70, sleeveOrInseamCm: 65 },
    ],
  },
  {
    id: 'gridline-pit-jacket',
    sku: 'OC-D04-J01',
    name: 'Gridline Canvas Pit Jacket',
    category: 'Jackets',
    price: 4999,
    gsmOrSpec: '14 oz Cotton Duck Canvas',
    fitProfile: 'Relaxed Pit Cut',
    tag: 'Limited Run',
    colorway: 'Matte Black / Chalk Stitch',
    image: '/src/assets/images/shuffle_card_pit_jacket_1796198461153.jpg',
    secondaryImage: '/src/assets/images/product_jacket_pit_1796153955702.jpg',
    plateType: 'jacket',
    isNewArrival: true,
    isFeatured: true,
    description:
      'Inspired by 1990s endurance garage mechanics. Built in rigid 14 oz brushed duck canvas with contrast chalk triple-stitching, dual chest bays, and custom gunmetal YKK two-way hardware.',
    craftNotes: [
      'Custom-milled 14 oz water-repellent cotton canvas shell',
      'Articulated elbow pleats and snap-tab collar',
      'Quilted satin-twill interior pocket with woven Drop 04 serial label',
    ],
    careInstructions: 'Spot clean or dry clean recommended. Cold hand wash if required.',
    measurements: [
      { size: 'S', chestCm: 118, lengthCm: 64, shoulderCm: 50, sleeveOrInseamCm: 61 },
      { size: 'M', chestCm: 124, lengthCm: 66, shoulderCm: 52, sleeveOrInseamCm: 62 },
      { size: 'L', chestCm: 130, lengthCm: 69, shoulderCm: 54, sleeveOrInseamCm: 64 },
      { size: 'XL', chestCm: 136, lengthCm: 71, shoulderCm: 56, sleeveOrInseamCm: 65 },
      { size: 'XXL', chestCm: 142, lengthCm: 74, shoulderCm: 58, sleeveOrInseamCm: 67 },
    ],
  },
  {
    id: 'paddock-cargo-pant',
    sku: 'OC-D04-P01',
    name: 'Paddock Ripstop Cargo',
    category: 'Outerwear',
    price: 3299,
    gsmOrSpec: '340 GSM Ripstop Twill',
    fitProfile: 'Wide Articulated Taper',
    tag: 'Restocked',
    colorway: 'Obsidian / Crimson Pull',
    image: '/src/assets/images/shuffle_card_ripstop_cargo_1796198462011.jpg',
    secondaryImage: '/src/assets/images/portrait_product_cargo_1796160661209.jpg',
    plateType: 'cargo',
    isNewArrival: true,
    description:
      'Six-pocket technical paddock trousers drafted with knee darts for unrestricted movement in the cockpit or on the street. Finished with concealed drawcord hems and crimson pull tabs.',
    craftNotes: [
      '340 GSM tear-resistant cotton-nylon ripstop weave',
      'Gusseted bellows cargo pockets with matte magnetic closures',
      'Toggle-adjustable ankle cuffs to switch between stacked and cropped',
    ],
    careInstructions: 'Machine wash cold. Line dry away from direct heat.',
    measurements: [
      { size: 'S', chestCm: 76, lengthCm: 102, shoulderCm: 32, sleeveOrInseamCm: 74 },
      { size: 'M', chestCm: 81, lengthCm: 104, shoulderCm: 34, sleeveOrInseamCm: 75 },
      { size: 'L', chestCm: 86, lengthCm: 106, shoulderCm: 36, sleeveOrInseamCm: 76 },
      { size: 'XL', chestCm: 91, lengthCm: 108, shoulderCm: 38, sleeveOrInseamCm: 77 },
      { size: 'XXL', chestCm: 96, lengthCm: 110, shoulderCm: 40, sleeveOrInseamCm: 78 },
    ],
  },
  {
    id: 'crimson-ink-tee',
    sku: 'OC-D04-T03',
    name: 'Monza Halftone Back Tee',
    category: 'Oversized T-shirts',
    price: 1399,
    gsmOrSpec: '280 GSM Heavy Jersey',
    fitProfile: 'Relaxed Dropped Shoulder',
    tag: 'Drop 04',
    colorway: 'Jet Black / Signal Red',
    image: '/src/assets/images/portrait_tee_backview_1796160661683.jpg',
    secondaryImage: '/src/assets/images/product_tee_halftone_1796153956515.jpg',
    plateType: 'tee',
    isNewArrival: true,
    description:
      'Heavyweight studio tee carrying an oversized back-plate graphic inspired by midnight tarmac runs and Japanese editorial ink prints.',
    craftNotes: [
      '280 GSM compact-spun single jersey',
      'Breathable water-based back screenprint',
      'Twin-needle sleeve and bottom hem',
    ],
    careInstructions: 'Cold wash inside out. Do not tumble dry.',
    measurements: [
      { size: 'S', chestCm: 112, lengthCm: 69, shoulderCm: 52, sleeveOrInseamCm: 22 },
      { size: 'M', chestCm: 118, lengthCm: 71, shoulderCm: 55, sleeveOrInseamCm: 23 },
      { size: 'L', chestCm: 124, lengthCm: 74, shoulderCm: 58, sleeveOrInseamCm: 24 },
      { size: 'XL', chestCm: 130, lengthCm: 76, shoulderCm: 61, sleeveOrInseamCm: 25 },
      { size: 'XXL', chestCm: 136, lengthCm: 79, shoulderCm: 64, sleeveOrInseamCm: 26 },
    ],
  },
  {
    id: 'crimson-atelier-jacket',
    sku: 'OC-D04-J02',
    name: 'Atelier Heavy Shell Jacket',
    category: 'Jackets',
    price: 5499,
    gsmOrSpec: '16 oz Washed Twill',
    fitProfile: 'Boxy Studio Outer',
    tag: 'Limited Run',
    colorway: 'Obsidian / Pewter Zip',
    image: '/src/assets/images/hero_slide_crimson_studio_1796160659936.jpg',
    secondaryImage: '/src/assets/images/product_jacket_pit_1796153955702.jpg',
    plateType: 'jacket',
    isNewArrival: true,
    description:
      'Architectural cropped studio jacket built in enzyme-washed 16 oz heavy twill with concealed storm placket and articulated shoulder gussets.',
    craftNotes: [
      '16 oz matte cotton twill shell',
      'Full brushed cotton lining for cold night commutes',
      'Internal welt pocket for essentials',
    ],
    careInstructions: 'Dry clean or cold spot wipe only.',
    measurements: [
      { size: 'S', chestCm: 120, lengthCm: 64, shoulderCm: 51, sleeveOrInseamCm: 61 },
      { size: 'M', chestCm: 126, lengthCm: 66, shoulderCm: 53, sleeveOrInseamCm: 62 },
      { size: 'L', chestCm: 132, lengthCm: 69, shoulderCm: 55, sleeveOrInseamCm: 64 },
      { size: 'XL', chestCm: 138, lengthCm: 71, shoulderCm: 57, sleeveOrInseamCm: 65 },
      { size: 'XXL', chestCm: 144, lengthCm: 73, shoulderCm: 59, sleeveOrInseamCm: 67 },
    ],
  },
  {
    id: 'telemetry-pit-cap',
    sku: 'OC-D04-A01',
    name: 'Telemetry 6-Panel Cap',
    category: 'Accessories',
    price: 999,
    gsmOrSpec: '12 oz Brushed Twill',
    fitProfile: 'Unstructured Low-Crown',
    tag: 'Drop 04',
    colorway: 'Carbon Black / Crimson',
    image: '/src/assets/images/shuffle_card_paddock_cap_1796198462302.jpg',
    secondaryImage: '/src/assets/images/portrait_product_cap_1796160660838.jpg',
    plateType: 'cap',
    isNewArrival: true,
    description:
      'Unstructured 6-panel paddock cap crafted in heavyweight brushed twill. Features raised crimson chain-stitch crest branding, curved brim memory visor, and matte black metal buckle strap.',
    craftNotes: [
      'Raised 3D chain-stitch embroidery on crown',
      'Moisture-wicking cotton twill interior sweatband',
      'One-size micro-adjustable back clasp (54 cm – 62 cm)',
    ],
    careInstructions: 'Spot clean gently with damp cloth. Air dry.',
    measurements: [
      { size: 'OS', chestCm: 58, lengthCm: 17, shoulderCm: 7, sleeveOrInseamCm: 62 },
    ],
  },
];

export const CATEGORY_SHOWCASES: CategoryShowcase[] = [
  {
    id: 'Oversized T-shirts',
    number: '01',
    title: 'Oversized T-shirts',
    subtitle: '280 GSM combed cotton & hand-inked comic halftones drafted with boxy drop-shoulder drape.',
    image: '/src/assets/images/shuffle_card_graphic_tee_1796198459643.jpg',
    campaignImage: '/src/assets/images/hero_slide_midnight_run_1796160659638.jpg',
    count: 3,
  },
  {
    id: 'Hoodies',
    number: '02',
    title: 'Hoodies',
    subtitle: '460 GSM structured loopback French terry fleece cut in boxy cropped paddock proportions.',
    image: '/src/assets/images/shuffle_card_boxy_hoodie_1796198461032.jpg',
    campaignImage: '/src/assets/images/product_hoodie_turbo_1796153955098.jpg',
    count: 1,
  },
  {
    id: 'Jackets',
    number: '03',
    title: 'Jackets',
    subtitle: '14–16 oz brushed duck canvas work jackets with contrast chalk stitching and gunmetal hardware.',
    image: '/src/assets/images/shuffle_card_pit_jacket_1796198461153.jpg',
    campaignImage: '/src/assets/images/hero_slide_crimson_studio_1796160659936.jpg',
    count: 2,
  },
  {
    id: 'Outerwear',
    number: '04',
    title: 'Outerwear',
    subtitle: '340 GSM articulated ripstop cargo silhouettes built for street movement.',
    image: '/src/assets/images/shuffle_card_ripstop_cargo_1796198462011.jpg',
    campaignImage: '/src/assets/images/portrait_product_cargo_1796160661209.jpg',
    count: 1,
  },
  {
    id: 'Accessories',
    number: '05',
    title: 'Accessories',
    subtitle: 'Low-crown brushed twill headwear & daily paddock essentials.',
    image: '/src/assets/images/shuffle_card_paddock_cap_1796198462302.jpg',
    campaignImage: '/src/assets/images/portrait_product_cap_1796160660838.jpg',
    count: 1,
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'lb-1',
    handle: '@kenji.tarmac',
    location: 'Mumbai Coastal Deck',
    collectionLabel: 'Graphic Capsule',
    caption: 'Oversized halftone back-print paired with wide articulated cargos.',
    productId: 'apex-88-tee',
    heightCm: 181,
    wornSize: 'L',
    image: '/src/assets/images/portrait_tee_backview_1796160661683.jpg',
  },
  {
    id: 'lb-2',
    handle: '@mira.inks',
    location: 'Bengaluru Studio 04',
    collectionLabel: 'Mineral Wash Edit',
    caption: 'Washed charcoal jersey against brutalist afternoon shadows.',
    productId: 'drift-panel-tee',
    heightCm: 174,
    wornSize: 'M',
    image: '/src/assets/images/portrait_lookbook_editorial_1796160661520.jpg',
  },
  {
    id: 'lb-3',
    handle: '@devon.apex',
    location: 'Pune Pit Garage',
    collectionLabel: 'Atelier Workwear',
    caption: 'Gridline 14 oz canvas jacket over wide tailored denim.',
    productId: 'gridline-pit-jacket',
    heightCm: 177,
    wornSize: 'M',
    image: '/src/assets/images/shuffle_card_pit_jacket_1796198461153.jpg',
  },
  {
    id: 'lb-4',
    handle: '@sora.panels',
    location: 'Delhi Rooftop Run',
    collectionLabel: 'Night Telemetry',
    caption: 'Paddock ripstop cargo trousers built for street movement.',
    productId: 'paddock-cargo-pant',
    heightCm: 179,
    wornSize: 'L',
    image: '/src/assets/images/shuffle_card_ripstop_cargo_1796198462011.jpg',
  },
];

export const SEED_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'OC-4088',
    status: 'Dispatched',
    date: 'Nov 28, 2026',
    customerName: 'Aarav Mehta',
    itemsSummary: '1x Apex 88 Halftone Tee (L), 1x Telemetry 6-Panel Cap (OS)',
    total: 2298,
    carrier: 'BlueDart Air Express · AWB #884910234',
    estimatedDelivery: 'Dec 03, 2026',
  },
  {
    orderNumber: 'OC-4102',
    status: 'In Quality Check',
    date: 'Dec 01, 2026',
    customerName: 'Rohan Kapoor',
    itemsSummary: '1x Gridline Canvas Pit Jacket (M)',
    total: 4999,
    carrier: 'Delhivery Express (Manifested)',
    estimatedDelivery: 'Dec 05, 2026',
  },
];
