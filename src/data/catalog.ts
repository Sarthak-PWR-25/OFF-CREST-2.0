export type ProductCategory = 'Heavyweight Tees' | 'Hoodies' | 'Outerwear' | 'Accessories';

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
  image?: string;
  plateType?: 'cargo' | 'cap' | 'tee' | 'hoodie' | 'jacket';
  description: string;
  craftNotes: string[];
  careInstructions: string;
  measurements: SizeMeasurement[];
}

export interface LookbookEntry {
  id: string;
  handle: string;
  location: string;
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

export const CAMPAIGN_IMAGES = {
  hero: '/src/assets/images/hero_campaign_apex_1796153954687.jpg',
  studioStory: '/src/assets/images/editorial_studio_story_1796153956081.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'apex-88-tee',
    sku: 'OC-D04-T01',
    name: 'Apex 88 Halftone Heavyweight Tee',
    category: 'Heavyweight Tees',
    price: 68,
    gsmOrSpec: '280 GSM Combed Cotton',
    fitProfile: 'Boxy Drop-Shoulder',
    tag: 'Drop 04',
    colorway: 'Obsidian Black / Racing Red Ink',
    image: '/src/assets/images/product_tee_apex_1796153955180.jpg',
    plateType: 'tee',
    description:
      'Cut from custom-milled 280 GSM ring-spun cotton jersey with a structured high-rib collar. Features original OFF CREST comic halftone formula artwork screen-printed in 8-layer discharge ink.',
    craftNotes: [
      '8-pass soft-hand discharge plastisol ink — zero cracking after wash',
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
    id: 'pitlane-460-hoodie',
    sku: 'OC-D04-H01',
    name: 'Pitlane 460 Boxy Crest Hoodie',
    category: 'Hoodies',
    price: 148,
    gsmOrSpec: '460 GSM French Terry',
    fitProfile: 'Boxy Cropped Hem',
    tag: 'Limited Run',
    colorway: 'Carbon Black / Crimson Thread',
    image: '/src/assets/images/product_hoodie_turbo_1796153955098.jpg',
    plateType: 'hoodie',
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
    name: 'Gridline Canvas Pit Work Jacket',
    category: 'Outerwear',
    price: 215,
    gsmOrSpec: '14 oz Cotton Duck Canvas',
    fitProfile: 'Relaxed Pit Cut',
    tag: 'Limited Run',
    colorway: 'Matte Black / Chalk Contrast Stitch',
    image: '/src/assets/images/product_jacket_pit_1796153955702.jpg',
    plateType: 'jacket',
    description:
      'Inspired by 1990s endurance garage mechanics. Built in rigid 14 oz brushed duck canvas with contrast chalk triple-stitching, dual zipped chest bays, and custom gunmetal YKK two-way hardware.',
    craftNotes: [
      'Custom-milled 14 oz water-repellent cotton canvas shell',
      'Articulated elbow pleats and snap-tab stand collar',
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
    id: 'drift-panel-tee',
    sku: 'OC-D04-T02',
    name: 'Drift Panel Washed Ink Tee',
    category: 'Heavyweight Tees',
    price: 74,
    gsmOrSpec: '280 GSM Mineral Washed',
    fitProfile: 'Boxy Drop-Shoulder',
    tag: 'Drop 04',
    colorway: 'Washed Charcoal / Crimson Accent',
    image: '/src/assets/images/product_tee_halftone_1796153956515.jpg',
    plateType: 'tee',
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
    id: 'paddock-cargo-pant',
    sku: 'OC-D04-P01',
    name: 'Paddock Articulated Cargo Pant',
    category: 'Outerwear',
    price: 164,
    gsmOrSpec: '340 GSM Ripstop Twill',
    fitProfile: 'Wide Articulated Taper',
    tag: 'Restocked',
    colorway: 'Obsidian / Gunmetal Hardware',
    plateType: 'cargo',
    description:
      'Six-pocket technical paddock trousers drafted with knee darts for unrestricted movement in the cockpit or on the street. Finished with concealed drawcord hems and anodized alloy belt loops.',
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
    id: 'telemetry-pit-cap',
    sku: 'OC-D04-A01',
    name: 'Telemetry 6-Panel Pit Cap',
    category: 'Accessories',
    price: 48,
    gsmOrSpec: '12 oz Brushed Twill',
    fitProfile: 'Unstructured Low-Crown',
    tag: 'Drop 04',
    colorway: 'Carbon Black / Crimson Embroidery',
    plateType: 'cap',
    description:
      'Unstructured 6-panel paddock cap crafted in heavyweight brushed twill. Features raised crimson chain-stitch crest branding, curved brim memory visor, and matte black metal buckle strap.',
    craftNotes: [
      'Raised 3D chain-stitch embroidery on front crown',
      'Moisture-wicking cotton twill interior sweatband',
      'One-size micro-adjustable back clasp (54 cm – 62 cm)',
    ],
    careInstructions: 'Spot clean gently with damp cloth. Air dry.',
    measurements: [
      { size: 'OS', chestCm: 58, lengthCm: 17, shoulderCm: 7, sleeveOrInseamCm: 62 },
    ],
  },
];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'lb-1',
    handle: '@kenji.tarmac',
    location: 'Tokyo Daikoku PA',
    caption: 'Pitlane 460 Hoodie in L — boxy drop sits right at the beltline beside the 964.',
    productId: 'pitlane-460-hoodie',
    heightCm: 181,
    wornSize: 'L',
    image: CAMPAIGN_IMAGES.hero,
  },
  {
    id: 'lb-2',
    handle: '@mira.inks',
    location: 'Berlin Studio 04',
    caption: 'Apex 88 Tee in M — 280 GSM cotton holds its collar crisp all night.',
    productId: 'apex-88-tee',
    heightCm: 172,
    wornSize: 'M',
    image: '/src/assets/images/product_tee_apex_1796153955180.jpg',
  },
  {
    id: 'lb-3',
    handle: '@devon.apex',
    location: 'Los Angeles Garage',
    caption: 'Gridline Canvas Jacket in L — triple contrast stitch hits different under sodium lights.',
    productId: 'gridline-pit-jacket',
    heightCm: 184,
    wornSize: 'L',
    image: '/src/assets/images/product_jacket_pit_1796153955702.jpg',
  },
  {
    id: 'lb-4',
    handle: '@sora.panels',
    location: 'Osaka Night Run',
    caption: 'Drift Panel Tee in XL — washed charcoal tones match raw denim and track concrete.',
    productId: 'drift-panel-tee',
    heightCm: 178,
    wornSize: 'XL',
    image: '/src/assets/images/product_tee_halftone_1796153956515.jpg',
  },
];

export const SEED_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'OC-4088',
    status: 'Dispatched',
    date: 'Nov 28, 2026',
    customerName: 'Alex Mercer',
    itemsSummary: '1x Apex 88 Halftone Tee (L), 1x Telemetry Pit Cap (OS)',
    total: 116,
    carrier: 'DHL Express · Tracking #884910234',
    estimatedDelivery: 'Dec 03, 2026',
  },
  {
    orderNumber: 'OC-4102',
    status: 'In Quality Check',
    date: 'Dec 01, 2026',
    customerName: 'Jordan Vance',
    itemsSummary: '1x Gridline Canvas Pit Jacket (M)',
    total: 215,
    carrier: 'Express Courier (Label Created)',
    estimatedDelivery: 'Dec 05, 2026',
  },
];
