import { PRODUCT_IMAGES } from "./product-images";
export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  categorySlug: string;
  subCategory: string;
  image: string;
  sizes: string[];
  colors: ProductColor[];
  priceLabel: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  isOffer: boolean;
  shortDesc: string;
  demoNote: string;
  /** MRP per pack size (LKR). */
  prices?: Record<string, { white?: number; colours?: number; whiteSale?: number; coloursSale?: number }>;
  /** Shop discount off MRP, in percent. */
  discountPct?: number;
  specs?: {
    surfaces?: string;
    dilution?: string;
    recoat?: string;
    coverage?: string;
    coats?: string;
    colours?: string;
    note?: string;
  };
}

export interface CategoryItem {
  slug: string;
  name: string;
  nameSi: string;
  image: string;
  description: string;
}

export interface BrandItem {
  id: string;
  name: string;
  tagline: string;
  accent: string;
  logo?: string;
}

export interface ColorSwatch {
  id: string;
  name: string;
  family: "Warm Neutrals" | "Earth Tones" | "Greens" | "Blues" | "Pastels" | "Modern Greys";
  hex: string;
  code: string;
}

export const CATEGORIES: CategoryItem[] = [
  { slug: "emulsion-paints", name: "Emulsion Paints", nameSi: "ඉමල්ෂන් තීන්ත", image: "/images/cat-interior.webp", description: "Interior wall emulsions in matt, silk, and washable finishes." },
  { slug: "weather-shield-paints", name: "Weather Shield Paints", nameSi: "කාලගුණ ආරක්ෂණ තීන්ත", image: "/images/cat-exterior.webp", description: "Exterior coatings for sun, rain, algae, and tropical weather protection." },
  { slug: "enamel-paints", name: "Enamel Paints", nameSi: "එනමල් තීන්ත", image: "/images/cat-hardware.webp", description: "Durable gloss and semi-gloss finishes for metal and timber." },
  { slug: "pu-varnish", name: "PU Varnish", nameSi: "PU වාර්නිෂ්", image: "/images/cat-wood.webp", description: "Polyurethane clear coats for premium wood protection and finishing." },
  { slug: "sanding-sealers", name: "Sanding Sealers", nameSi: "සැන්ඩින් සීලර්", image: "/images/cat-wood.webp", description: "Wood preparation sealers for smooth, professional top-coat results." },
  { slug: "floor-paints", name: "Floor Paints", nameSi: "බිම් තීන්ත", image: "/images/cat-interior.webp", description: "Hard-wearing coatings for concrete, cement, and industrial floors." },
  { slug: "water-based-wood-coatings", name: "Water-Based Wood Coatings", nameSi: "ජල පාදක ලී ආලේපන", image: "/images/cat-wood.webp", description: "Low-odour stains and protective coatings for interior and exterior timber." },
  { slug: "roofing-paints", name: "Roofing Paints", nameSi: "වහල තීන්ත", image: "/images/cat-exterior.webp", description: "Protective and decorative coatings for roof tiles and roofing surfaces." },
  { slug: "primers", name: "Primers", nameSi: "ප්‍රයිමර්", image: "/images/cat-wall-prep.webp", description: "Wall, wood, and metal primers for stronger adhesion and coverage." },
  { slug: "waterproofing-paints", name: "Waterproofing Paints", nameSi: "ජල ආරක්ෂණ තීන්ත", image: "/images/cat-waterproofing.webp", description: "Waterproof coatings for walls, roofs, terraces, and damp-prone areas." },
  { slug: "waterproofing-2k", name: "Waterproofing 2K Packs", nameSi: "2K ජල ආරක්ෂණ පැක්", image: "/images/cat-waterproofing.webp", description: "Two-component professional waterproofing systems." },
  { slug: "wall-fillers", name: "Wall Fillers", nameSi: "වෝල් ෆිලර්", image: "/images/cat-wall-prep.webp", description: "Skim coats, fillers, and putties for smooth wall preparation." },
  { slug: "automotive-paints", name: "Automotive Paints", nameSi: "වාහන තීන්ත", image: "/images/cat-hardware.webp", description: "Automotive refinishing paints, primers, and related coatings." },
  { slug: "paint-brushes", name: "Paint Brushes", nameSi: "පින්තාරු බුරුසු", image: "/images/cat-accessories.webp", description: "Professional brushes for emulsion, enamel, varnish, and detail work." },
  { slug: "marine-paints", name: "Marine Paints", nameSi: "මැරීන් තීන්ත", image: "/images/cat-exterior.webp", description: "Protective marine coatings for demanding wet environments." },
  { slug: "gold-paints", name: "Gold Paints", nameSi: "රන් පැහැති තීන්ත", image: "/images/cat-hardware.webp", description: "Decorative gold, metallic, and specialty finishes." },
  { slug: "others", name: "Others", nameSi: "වෙනත්", image: "/images/cat-hardware.webp", description: "Painting tools, sealants, abrasives, hardware, and other essentials." },
];

export const BRANDS: BrandItem[] = [
  { id: "dulux", name: "Dulux", tagline: "Pentalite, Weathershield & Aquatech", accent: "#1A4B8C", logo: "/images/brand-dulux.webp" },
  { id: "multilac", name: "Multilac", tagline: "Platinum, Weather Guard & 3in1", accent: "#B8332A", logo: "/images/brand-multilac.webp" },
  { id: "jat", name: "JAT Paints", tagline: "Sayerlack Woodcare & Interior", accent: "#246B48", logo: "/images/brand-jat.webp" },
  { id: "nippon", name: "Nippon Paint", tagline: "Weatherbond, Vinilex & Aqua Proof", accent: "#D32F2F", logo: "/images/brand-nippon.webp" },
  { id: "causeway", name: "Causeway Paint", tagline: "Classique GLO, Enamel & Primers", accent: "#15343D", logo: "/images/brand-causeway.webp" },
  { id: "wapp", name: "WAPP", tagline: "Construction Chemicals & Waterproofing", accent: "#235E9A", logo: "/images/brand-wapp.webp" },
  { id: "thames", name: "Thames", tagline: "Paints & Protective Coatings", accent: "#204A6B", logo: "/images/brand-thames.webp" },
  { id: "jodo", name: "Jodo", tagline: "Paints & Finishing Products", accent: "#8A3D2F", logo: "/images/brand-jodo.webp" },
  { id: "dr-fixit", name: "Dr. Fixit", tagline: "Professional Waterproofing Solutions", accent: "#D32F2F", logo: "/images/brand-dr-fixit.webp" },
  { id: "standard-paint", name: "Standard Paint", tagline: "Decorative & Industrial Coatings", accent: "#244D3C", logo: "/images/brand-standard-paint.webp" },
  { id: "sf", name: "SF", tagline: "Paint & Surface Solutions", accent: "#3F4B57", logo: "/images/brand-sf.webp" },
  { id: "universal-paint", name: "Universal Paint", tagline: "General-Purpose Paints & Finishes", accent: "#694A35", logo: "/images/brand-universal-paint.webp" },
  { id: "paintzone-select", name: "Paintzone Select", tagline: "Brushes, Rollers & Hardware", accent: "#15343D", logo: "/images/paintzone-logo-full.webp" },
];

export const COLOUR_EXPLORER_SWATCHES: ColorSwatch[] = [
  // Warm Neutrals
  { id: "wn-1", name: "Warm Ivory", family: "Warm Neutrals", hex: "#F3EDE0", code: "PZ-101" },
  { id: "wn-2", name: "Kandy Linen", family: "Warm Neutrals", hex: "#E6DCCA", code: "PZ-102" },
  { id: "wn-3", name: "Almond Cream", family: "Warm Neutrals", hex: "#DFD0B8", code: "PZ-103" },
  { id: "wn-4", name: "Champagne Sand", family: "Warm Neutrals", hex: "#D8C09D", code: "PZ-104" },
  // Earth Tones
  { id: "et-1", name: "Soft Terracotta", family: "Earth Tones", hex: "#C97860", code: "PZ-201" },
  { id: "et-2", name: "Cinnamon Clay", family: "Earth Tones", hex: "#B57B5E", code: "PZ-202" },
  { id: "et-3", name: "Desert Ochre", family: "Earth Tones", hex: "#C89B6E", code: "PZ-203" },
  { id: "et-4", name: "Roasted Umber", family: "Earth Tones", hex: "#8F6A52", code: "PZ-204" },
  // Greens
  { id: "gr-1", name: "Muted Sage", family: "Greens", hex: "#A9B9AD", code: "PZ-301" },
  { id: "gr-2", name: "Eucalyptus Mist", family: "Greens", hex: "#8FA899", code: "PZ-302" },
  { id: "gr-3", name: "Tea Leaf Olive", family: "Greens", hex: "#76896E", code: "PZ-303" },
  { id: "gr-4", name: "Deep Paintzone Teal", family: "Greens", hex: "#2A5863", code: "PZ-304" },
  // Blues
  { id: "bl-1", name: "Coastal Sky", family: "Blues", hex: "#B4CAD6", code: "PZ-401" },
  { id: "bl-2", name: "Harbour Slate", family: "Blues", hex: "#7393A7", code: "PZ-402" },
  { id: "bl-3", name: "Monsoon Blue", family: "Blues", hex: "#4D6D82", code: "PZ-403" },
  { id: "bl-4", name: "Midnight Indigo", family: "Blues", hex: "#2B4257", code: "PZ-404" },
  // Pastels
  { id: "pa-1", name: "Blush Petal", family: "Pastels", hex: "#EBD5D0", code: "PZ-501" },
  { id: "pa-2", name: "Morning Lavender", family: "Pastels", hex: "#D8D3E3", code: "PZ-502" },
  { id: "pa-3", name: "Mint Whisper", family: "Pastels", hex: "#D3E3DB", code: "PZ-503" },
  { id: "pa-4", name: "Buttercream", family: "Pastels", hex: "#F2E5C6", code: "PZ-504" },
  // Modern Greys
  { id: "mg-1", name: "Pebble Mist", family: "Modern Greys", hex: "#D8D9D6", code: "PZ-601" },
  { id: "mg-2", name: "Silver Ash", family: "Modern Greys", hex: "#B6BAB8", code: "PZ-602" },
  { id: "mg-3", name: "Architectural Grey", family: "Modern Greys", hex: "#8A9092", code: "PZ-603" },
  { id: "mg-4", name: "Charcoal Stone", family: "Modern Greys", hex: "#4F565A", code: "PZ-604" },
];

const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-01",
    slug: "interior-matte-emulsion",
    name: "Dulux Pentalite Interior Emulsion",
    brand: "Dulux",
    category: "Emulsion Paints",
    categorySlug: "emulsion-paints",
    subCategory: "Interior Emulsion",
    image: "/images/prod-01-interior-emulsion.webp",
    sizes: ["1L", "4L", "10L", "20L"],
    colors: [
      { name: "Warm Ivory", hex: "#FAF8F4" },
      { name: "Muted Sage", hex: "#A9B9AD" },
      { name: "Pebble Mist", hex: "#D8D9D6" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: true,
    shortDesc: "Smooth low-odour matte interior emulsion formulated for clean everyday living spaces.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-02",
    slug: "luxury-pearl-sheen-emulsion",
    name: "Multilac Premium Sheen Emulsion",
    brand: "Multilac",
    category: "Emulsion Paints",
    categorySlug: "emulsion-paints",
    subCategory: "Premium Sheen Emulsion",
    image: "/images/pack-multilac-premium-clean.webp",
    sizes: ["1L", "4L", "10L"],
    colors: [
      { name: "Champagne Sand", hex: "#D8C09D" },
      { name: "Warm Ivory", hex: "#F3EDE0" },
      { name: "Blush Petal", hex: "#EBD5D0" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: true,
    isOffer: true,
    shortDesc: "Washable mid-sheen interior finish with subtle light reflection and stain resistance.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-03",
    slug: "weather-shield-exterior-acrylic",
    name: "Dulux Weathershield Extra Exterior",
    brand: "Dulux",
    category: "Weather Shield Paints",
    categorySlug: "weather-shield-paints",
    subCategory: "Exterior Paint",
    image: "/images/prod-03-exterior-shield.webp",
    sizes: ["1L", "4L", "10L", "20L"],
    colors: [
      { name: "Kandy Linen", hex: "#E6DCCA" },
      { name: "Soft Terracotta", hex: "#C97860" },
      { name: "Architectural Grey", hex: "#8A9092" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: true,
    shortDesc: "UV- and monsoon-resistant exterior emulsion built for Sri Lankan tropical climates.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-04",
    slug: "tropical-elastomeric-exterior",
    name: "Nippon Paint Weatherbond Exterior",
    brand: "Nippon Paint",
    category: "Weather Shield Paints",
    categorySlug: "weather-shield-paints",
    subCategory: "Weather-resistant Paint",
    image: "/images/prod-04-elastomeric-exterior.webp",
    sizes: ["4L", "10L", "20L"],
    colors: [
      { name: "Soft Terracotta", hex: "#C97860" },
      { name: "Almond Cream", hex: "#DFD0B8" },
      { name: "Harbour Slate", hex: "#7393A7" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Flexible hairline-crack bridging exterior coating with anti-fungal protection.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-05",
    slug: "architectural-wall-filler-skim-coat",
    name: "Multilac Wall Filler & Skim Coat",
    brand: "Multilac",
    category: "Wall Fillers",
    categorySlug: "wall-fillers",
    subCategory: "Wall Filler",
    image: "/images/prod-05-wall-filler.webp",
    sizes: ["5kg", "20kg"],
    colors: [{ name: "Natural White", hex: "#F7F5F0" }],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "Fine-grade cementitious skim coat for levelling plastered interior and exterior walls.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-06",
    slug: "smooth-acrylic-wall-putty",
    name: "Nippon Skim Coat Putty",
    brand: "Nippon Paint",
    category: "Wall Fillers",
    categorySlug: "wall-fillers",
    subCategory: "Wall Putty",
    image: "/images/pack-nippon-skim-coat.webp",
    sizes: ["1kg", "5kg", "20kg"],
    colors: [{ name: "Pure White", hex: "#FFFFFF" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Ready-mixed acrylic putty for ultra-smooth interior wall preparation before emulsion.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-07",
    slug: "alkali-resistant-wall-primer",
    name: "Causeway Alkali-Resistant Wall Primer",
    brand: "Causeway Paint",
    category: "Primers",
    categorySlug: "primers",
    subCategory: "Wall Primer",
    image: "/images/prod-07-wall-primer.webp",
    sizes: ["1L", "4L", "10L"],
    colors: [{ name: "Primer White", hex: "#F2F1ED" }],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "High-adhesion undercoat sealing fresh masonry and preventing efflorescence.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-08",
    slug: "teak-mahogany-wood-stain",
    name: "JAT Woodcare Teak Stain",
    brand: "JAT Paints",
    category: "Water-Based Wood Coatings",
    categorySlug: "water-based-wood-coatings",
    subCategory: "Wood Stain",
    image: "/images/prod-08-wood-stain.webp",
    sizes: ["500ml", "1L", "4L"],
    colors: [
      { name: "Natural Teak", hex: "#A86C3B" },
      { name: "Burmese Mahogany", hex: "#6F3B26" },
      { name: "Walnut", hex: "#4D3426" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: true,
    shortDesc: "Deep-penetrating timber stain highlighting natural grain on doors, frames, and furniture.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-09",
    slug: "polyurethane-wood-top-coat",
    name: "JAT Sayerlack Polyurethane Top Coat",
    brand: "JAT Paints",
    category: "PU Varnish",
    categorySlug: "pu-varnish",
    subCategory: "Wood Top Coat",
    image: "/images/prod-09-wood-topcoat.webp",
    sizes: ["500ml", "1L", "4L"],
    colors: [
      { name: "Clear Satin", hex: "#E8DFCE" },
      { name: "Clear Gloss", hex: "#F5F0E6" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Scratch- and moisture-resistant clear polyurethane finish for interior and exterior timber.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-10",
    slug: "super-gloss-enamel-paint",
    name: "Asian Paints Causeway Classique GLO",
    brand: "Causeway Paint",
    category: "Enamel Paints",
    categorySlug: "enamel-paints",
    subCategory: "Enamel Paint",
    image: "/images/pack-causeway-classique.webp",
    sizes: ["500ml", "1L", "4L"],
    colors: [
      { name: "Charcoal Black", hex: "#202529" },
      { name: "Deep Teal", hex: "#15343D" },
      { name: "Brilliant White", hex: "#FFFFFF" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "Tough high-gloss alkyd enamel for steel grilles, gates, railings, and timber trim.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-11",
    slug: "roof-terrace-waterproofing-coating",
    name: "Nippon Aqua Proof 7 in 1",
    brand: "Nippon Paint",
    category: "Waterproofing Paints",
    categorySlug: "waterproofing-paints",
    subCategory: "Waterproofing Products",
    image: "/images/pack-nippon-aquaproof.webp",
    sizes: ["4L", "10L", "20L"],
    colors: [
      { name: "Slate Grey", hex: "#636B70" },
      { name: "Terracotta Red", hex: "#A8523B" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: true,
    isOffer: true,
    shortDesc: "Seamless elastomeric waterproofing membrane for flat concrete slabs and parapet walls.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-12",
    slug: "damp-proof-wall-sealant",
    name: "Dulux Aquatech Waterproof Basecoat",
    brand: "Dulux",
    category: "Waterproofing Paints",
    categorySlug: "waterproofing-paints",
    subCategory: "Waterproofing Products",
    image: "/images/prod-12-damp-seal.webp",
    sizes: ["1L", "4L", "10L"],
    colors: [{ name: "Sealant White", hex: "#F7F8F9" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Breathable moisture-barrier coating preventing damp patches and peeling plaster.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-13",
    slug: "pro-natural-bristle-brush-set",
    name: "Pro Natural Bristle Brush Set (3-Pack)",
    brand: "Paintzone Select",
    category: "Paint Brushes",
    categorySlug: "paint-brushes",
    subCategory: "Paint Brushes",
    image: "/images/prod-13-brush-set.webp",
    sizes: ['2" + 3" + 4" Set'],
    colors: [{ name: "Beechwood", hex: "#D7B38A" }],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: true,
    shortDesc: "Low-shed natural bristle brushes with stainless ferrules for smooth emulsion and enamel flow.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-14",
    slug: "precision-angled-sash-brush",
    name: "Precision Angled Sash Brush",
    brand: "Paintzone Select",
    category: "Paint Brushes",
    categorySlug: "paint-brushes",
    subCategory: "Paint Brushes",
    image: "/images/prod-14-angled-sash-brush.webp",
    sizes: ['2"', '2.5"'],
    colors: [{ name: "Walnut & Brass", hex: "#5C4033" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Tapered angled filaments for crisp cutting-in along ceilings, skirting, and window frames.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-15",
    slug: "microfiber-paint-roller-9-inch",
    name: "Microfiber 9-Inch Paint Roller",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Paint Rollers",
    image: "/images/prod-15-microfiber-roller.webp",
    sizes: ['9" Standard', '9" Heavy Pile'],
    colors: [{ name: "Deep Teal Grip", hex: "#15343D" }],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "High-capacity lint-free microfiber sleeve on a balanced ergonomic cage frame.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-16",
    slug: "roller-tray-extension-pole-kit",
    name: "Roller Tray & Extension Pole Kit",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Paint Rollers",
    image: "/images/prod-16-roller-tray-kit.webp",
    sizes: ["Complete 3-Piece Kit"],
    colors: [{ name: "Charcoal & Steel", hex: "#383E42" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: true,
    shortDesc: "Ribbed metal paint tray, telescopic aluminum pole, and 4-inch mini detail roller.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-17",
    slug: "stainless-putty-knife-scraper-set",
    name: "Stainless Putty Knife & Scraper Set",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Painting Tools",
    image: "/images/prod-17-putty-knife-set.webp",
    sizes: ['1" + 2" + 4" Set'],
    colors: [{ name: "Hardwood Handle", hex: "#6B442A" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "Flexible rust-resistant blades with brass-riveted hardwood handles for putty and scraping.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-18",
    slug: "masking-tape-sandpaper-prep-pack",
    name: "Masking Tape & Wet/Dry Sandpaper Pack",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Painting Tools",
    image: "/images/prod-18-masking-sandpaper.webp",
    sizes: ["18mm + 24mm + P120/P240"],
    colors: [{ name: "Painter Green", hex: "#6E9B77" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Clean-release painter's masking tapes paired with assorted wet-and-dry abrasive sheets.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-19",
    slug: "neutral-silicone-sealant-caulking-gun",
    name: "Neutral Silicone Sealant & Caulking Gun",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Hardware Accessories",
    image: "/images/prod-19-silicone-sealant.webp",
    sizes: ["300ml + Gun", "300ml Cartridge"],
    colors: [
      { name: "Clear", hex: "#E5ECEE" },
      { name: "White", hex: "#FFFFFF" },
    ],
    priceLabel: "Contact for Price",
    isFeatured: true,
    isNewArrival: false,
    isOffer: false,
    shortDesc: "Weatherproof neutral-cure silicone sealant with a heavy-duty steel skeleton caulking gun.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
  {
    id: "prod-20",
    slug: "architectural-hinges-brass-padlock-kit",
    name: "Stainless Hinges & Brass Padlock Kit",
    brand: "Paintzone Select",
    category: "Others",
    categorySlug: "others",
    subCategory: "Hardware Accessories",
    image: "/images/prod-20-hardware-kit.webp",
    sizes: ["Standard Door Set"],
    colors: [{ name: "Brushed Steel & Brass", hex: "#C8B07B" }],
    priceLabel: "Contact for Price",
    isFeatured: false,
    isNewArrival: true,
    isOffer: false,
    shortDesc: "Heavy-duty stainless steel butt hinges, solid brass padlock, and matching mounting screws.",
    demoNote: "Contact Paintzone.lk for availability, pack sizes, colours, and current pricing.",
  },
];

import { REAL_PRODUCTS } from "./real-products";

// Demo entries replaced by real catalogue products.
const REPLACED = new Set(["prod-01", "prod-02", "prod-03", "prod-04", "prod-08", "prod-10", "prod-12"]);

export const PRODUCTS: Product[] = [...REAL_PRODUCTS, ...DEMO_PRODUCTS.filter((p) => !REPLACED.has(p.id))].map((p) =>
  PRODUCT_IMAGES[p.id] ? { ...p, image: PRODUCT_IMAGES[p.id] } : p,
);
