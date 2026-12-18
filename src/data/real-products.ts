import { WAPP_COLOURS } from "./wapp-colours";
// Real products from Avon Paint & Hardware (Paintzone.lk) — prices from the shop's own
// handwritten price list (MRP, LKR) and specs from the original Dulux "Products at a glance"
// catalogue. Packshots are the shop's own photos of Sri Lankan packs (background removed).
// Prices/specs marked `verify` need a manual check against the source.
import type { Product } from "./catalog";

export interface SizePrice {
  white?: number; // Brilliant White MRP
  colours?: number; // Colours MRP
  whiteSale?: number;
  coloursSale?: number;
}

export interface ProductSpecs {
  surfaces?: string;
  dilution?: string;
  recoat?: string;
  coverage?: string;
  coats?: string;
  colours?: string;
  note?: string;
}

const P = "/images/packshots/";
const PENDING = `${P}pending.webp`;
const CONTACT = "Contact Paintzone.lk to confirm stock, tinting and current pricing.";
const WHITE_AND_COLOURS = [
  { name: "Brilliant White", hex: "#FFFFFF" },
  { name: "Cool Blue", hex: "#9CC9CB" },
  { name: "Buttermilk", hex: "#F3DFA6" },
];

type Real = Product & { prices?: Record<string, SizePrice>; discountPct?: number; specs?: ProductSpecs };

const base = {
  isFeatured: false,
  isNewArrival: false,
  isOffer: false,
  demoNote: CONTACT,
  colors: WHITE_AND_COLOURS,
  priceLabel: "Contact for Price",
};

const INTERIOR = "Interior walls (brick, cement, ceilings, plaster, asbestos, wallboard)";
const EXTERIOR = "Exterior walls (sand faced, brick, cement, plaster, asbestos)";

export const REAL_PRODUCTS: Real[] = [
  // ---------------- Interior emulsion ----------------
  {
    ...base, id: "dulux-pentalite", slug: "dulux-pentalite", name: "Dulux Pentalite", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}dulux-pentalite.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true, isOffer: true,
    shortDesc: "Dulux interior emulsion with a smooth finish for everyday living spaces.",
    prices: { "20L": { white: 47580 }, "10L": { white: 24900, colours: 24500 }, "4L": { white: 10180, colours: 9990 }, "1L": { white: 2845, colours: 2785 } },
    discountPct: 30,
    specs: { surfaces: INTERIOR, dilution: "Up to 60%", recoat: "1 to 2 hrs", coverage: "Up to 225 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-superkote-interior", slug: "dulux-superkote-interior", name: "Dulux SuperKote Interior", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}dulux-superkote-interior.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true,
    shortDesc: "Dulux SuperKote interior emulsion for walls and ceilings.",
    prices: { "20L": { white: 31460 }, "10L": { white: 16500, colours: 16500 }, "4L": { white: 6880, colours: 6880 }, "1L": { white: 1920, colours: 1920 } },
    discountPct: 30,
    specs: { surfaces: INTERIOR, dilution: "Up to 20%", recoat: "1 to 4 hrs", coverage: "Up to 225 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-superkote-smartchoice-interior", slug: "dulux-superkote-smartchoice-interior", name: "Dulux SuperKote SmartChoice Interior", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}dulux-superkote-smartchoice-interior.webp`, sizes: ["1L", "4L", "10L", "20L"], isNewArrival: true,
    shortDesc: "Value interior emulsion from the Dulux SuperKote range.",
    prices: { "20L": { white: 26175 }, "10L": { white: 13190, colours: 13190 }, "4L": { white: 5500, colours: 5500 }, "1L": { white: 1510, colours: 1510 } },
    discountPct: 30,
  },
  {
    ...base, id: "dulux-light-and-space", slug: "dulux-light-and-space", name: "Dulux Light & Space", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}dulux-light-and-space.webp`, sizes: ["1L", "5L"], isFeatured: true, isOffer: true,
    shortDesc: "Light-reflecting interior emulsion that helps rooms feel brighter.",
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }, { name: "Blue Light", hex: "#D9F0EE" }, { name: "Early Dawn", hex: "#FBEADB" }],
    prices: { "5L": { colours: 19450 }, "1L": { colours: 4325 } },
    discountPct: 40,
    specs: { surfaces: INTERIOR, dilution: "Up to 20%", recoat: "1 to 2 hrs", coverage: "Up to 170 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-easycare", slug: "dulux-easycare", name: "Dulux EasyCare", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}dulux-easycare.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true,
    shortDesc: "Washable Dulux interior emulsion for busy family homes.",
    prices: { "20L": { white: 54635 }, "10L": { white: 28585, colours: 27850 }, "4L": { white: 11700, colours: 11600 }, "1L": { white: 3265, colours: 3200 } },
    discountPct: 20,
    specs: { surfaces: INTERIOR, dilution: "Up to 40%", recoat: "4 hrs", coverage: "Up to 225 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-ambiance", slug: "dulux-ambiance", name: "Dulux Ambiance", brand: "Dulux",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: PENDING, sizes: ["1L", "5L"],
    shortDesc: "Premium Dulux interior emulsion.",
    specs: { surfaces: INTERIOR, dilution: "Up to 40%", recoat: "4 hrs", coverage: "Up to 225 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "multilac-premium-sheen-emulsion", slug: "multilac-premium-sheen-emulsion", name: "Multilac Premium Sheen Emulsion", brand: "Multilac",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}multilac-premium-sheen-emulsion.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true, isOffer: true,
    shortDesc: "Multilac interior emulsion with a soft sheen finish.",
    prices: { "20L": { white: 38990 }, "10L": { white: 20590, colours: 20950 }, "4L": { white: 8590, colours: 8590 }, "1L": { white: 2490, colours: 2490 } },
    discountPct: 40,
  },
  {
    ...base, id: "nippon-emulsion", slug: "nippon-emulsion", name: "Nippon Paint Nippolac Emulsion", brand: "Nippon Paint",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}nippon-nippolac-emulsion.webp`, sizes: ["1L", "4L", "10L", "20L"],
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }],
    shortDesc: "Nippon Paint emulsion paint for interior use.",
    prices: { "20L": { white: 34830 }, "10L": { white: 18260 }, "4L": { white: 7710 }, "1L": { white: 2190 } },
    discountPct: 25,
  },
  {
    ...base, id: "asian-paints-classique-glo", slug: "asian-paints-causeway-classique-glo", name: "Asian Paints Causeway Classique GLO", brand: "Causeway Paint",
    category: "Emulsion Paints", categorySlug: "emulsion-paints", subCategory: "Interior Emulsion",
    image: `${P}asian-paints-causeway-classique-glo.webp`, sizes: ["1L", "4L", "10L", "20L"], isNewArrival: true,
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }],
    shortDesc: "Premium interior emulsion with an elegant sheen.",
    prices: { "20L": { white: 38600 }, "10L": { white: 20400 }, "4L": { white: 8600 }, "1L": { white: 2350 } },
    discountPct: 33,
  },

  // ---------------- Exterior / weather shield ----------------
  {
    ...base, id: "dulux-weathershield", slug: "dulux-weathershield", name: "Dulux Weathershield", brand: "Dulux",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}dulux-weathershield.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true,
    shortDesc: "Dulux Weathershield all-weather protection for exterior walls.",
    prices: { "20L": { white: 64550 }, "10L": { white: 33100, colours: 34100 }, "4L": { white: 13450, colours: 13990 }, "1L": { white: 3740, colours: 3840 } },
    discountPct: 30,
    specs: { surfaces: EXTERIOR, dilution: "Up to 20%", recoat: "4 hrs", coverage: "Up to 110 sq. ft. per litre", coats: "2 coat application", note: "Specs from the Weathershield Core catalogue entry." },
  },
  {
    ...base, id: "dulux-weathershield-powerflexx", slug: "dulux-weathershield-powerflexx", name: "Dulux Weathershield Powerflexx", brand: "Dulux",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}dulux-weathershield-powerflexx.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true, isOffer: true,
    shortDesc: "Top-of-range Dulux exterior paint for maximum weather protection.",
    prices: { "20L": { white: 78035 }, "10L": { white: 39995, colours: 39995 }, "4L": { white: 16135, colours: 16135 }, "1L": { white: 4470, colours: 4470 } },
    discountPct: 30,
    specs: { surfaces: EXTERIOR, dilution: "Up to 20%", recoat: "4 to 6 hrs", coverage: "Up to 120 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-superkote-exterior", slug: "dulux-superkote-exterior", name: "Dulux SuperKote Exterior", brand: "Dulux",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}dulux-superkote-exterior.webp`, sizes: ["1L", "4L", "10L", "20L"],
    shortDesc: "Dulux SuperKote exterior emulsion for outside walls.",
    prices: { "20L": { white: 41960 }, "10L": { white: 21875, colours: 21675 }, "4L": { white: 8970, colours: 8870 }, "1L": { white: 2450, colours: 2450 } },
    discountPct: 30,
    specs: { surfaces: EXTERIOR, dilution: "Up to 20%", recoat: "4 hrs", coverage: "Up to 110 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-superkote-smartchoice-exterior", slug: "dulux-superkote-smartchoice-exterior", name: "Dulux SuperKote SmartChoice Exterior", brand: "Dulux",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}dulux-superkote-smartchoice-exterior.webp`, sizes: ["1L", "4L", "10L", "20L"], isNewArrival: true,
    shortDesc: "Value exterior emulsion from the Dulux SuperKote range.",
    prices: { "20L": { white: 29900 }, "10L": { white: 15425, colours: 15425 }, "4L": { white: 6255, colours: 6255 }, "1L": { white: 1715, colours: 1715 } },
    discountPct: 30,
  },
  {
    ...base, id: "multilac-weather-guard", slug: "multilac-weather-guard", name: "Multilac Weather Guard Ultra", brand: "Multilac",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}multilac-weather-guard.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true, isOffer: true,
    shortDesc: "Multilac exterior emulsion with UV protection.",
    prices: { "20L": { white: 52490 }, "10L": { white: 27290, colours: 27290 }, "4L": { white: 11390, colours: 11390 }, "1L": { white: 2990, colours: 2990 } },
    discountPct: 40,
  },

  {
    ...base, id: "nippon-weatherproof", slug: "nippon-nippolac-weatherproof", name: "Nippon Paint Nippolac Weatherproof", brand: "Nippon Paint",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}nippon-weatherproof.webp`, sizes: ["1L", "4L", "10L", "20L"], isNewArrival: true,
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }],
    shortDesc: "Nippon exterior emulsion that resists harsh weather and algae, keeping homes looking better for longer.",
    prices: { "20L": { white: 49500 }, "10L": { white: 26200 }, "4L": { white: 10850 }, "1L": { white: 2950 } },
    discountPct: 30,
    specs: { surfaces: "Plaster, cement and concrete. Apply one coat of Nippolac Alkali Resistant Wall Primer first", dilution: "Maximum 20 - 25% with clean water", recoat: "3 - 4 hours under normal conditions", coverage: "16 - 18 m² per litre (170 - 190 sq. ft.), depending on the substrate", coats: "2 coats (brush, roller or spray gun)", note: "Specs from the pack label." },
  },
  {
    ...base, id: "asian-paints-apex-shield", slug: "asian-paints-causeway-apex-shield", name: "Asian Paints Causeway Apex Shield", brand: "Causeway Paint",
    category: "Weather Shield Paints", categorySlug: "weather-shield-paints", subCategory: "Exterior Emulsion",
    image: `${P}asian-paints-apex-shield.webp`, sizes: ["1L", "4L", "10L", "20L"], isNewArrival: true,
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }],
    shortDesc: "Weather resistant exterior emulsion with dirt and algae resistance and a 5-year performance warranty.",
    prices: { "20L": { white: 49900 }, "10L": { white: 26300 }, "4L": { white: 10950 }, "1L": { white: 2950 } },
    discountPct: 35,
    specs: { surfaces: "Exterior walls. Fill cracks with Causeway Exterior Wall Putty and prime with one coat of Causeway Exterior Wall Filler", dilution: "25 - 30% with water", recoat: "4 - 6 hours between coats", coverage: "14 - 16 m² per litre (4L pack)", coats: "2 - 3 coats", note: "Specs from the pack label." },
  },

  // ---------------- Other Dulux products (catalogue specs, price pending) ----------------
  {
    ...base, id: "dulux-gloss-plus", slug: "dulux-gloss-plus", name: "Dulux Gloss Plus", brand: "Dulux",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Enamel", image: PENDING, sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }, { name: "Post Office Red", hex: "#8E1420" }, { name: "Black", hex: "#111111" }],
    shortDesc: "Gloss enamel for interior and exterior wood and steel.",
    specs: { surfaces: "Interior and exterior wooden and steel surfaces", dilution: "Use 850-8 Dulux Thinner (10% - 20%)", recoat: "16 to 24 hrs", coverage: "Up to 160 sq. ft. per litre", coats: "2 coat application. Use a primer (Wood Aluminium Primer & Sealer)" },
  },
  {
    ...base, id: "dulux-aquatech-waterproofing", slug: "dulux-aquatech-waterproofing", name: "Dulux AquaTech Premium Waterproofing Paint", brand: "Dulux",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Waterproofing", image: PENDING, sizes: ["1L", "4L", "10L", "20L"],
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }, { name: "Cool Blue", hex: "#A6DCE3" }, { name: "Flint Grey", hex: "#5F6162" }],
    shortDesc: "Premium waterproofing paint for vertical walls.",
    specs: { surfaces: "Clean interior or exterior vertical walls", dilution: "Up to 10%", recoat: "4 to 6 hrs", coverage: "Up to 55 sq. ft. per litre", coats: "2 coat application" },
  },
  {
    ...base, id: "dulux-aquatech-fungicidal-wash", slug: "dulux-aquatech-fungicidal-wash", name: "Dulux AquaTech Fungicidal Wash", brand: "Dulux",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Surface Treatment", image: PENDING, sizes: ["5L"], colors: [{ name: "Standard", hex: "#E5E7EB" }],
    shortDesc: "Surface wash that prevents regrowth of fungus before painting.",
    specs: { surfaces: "Interior and exterior walls", recoat: "12 hrs", coverage: "210 sq. ft. per litre" },
  },
  {
    ...base, id: "dulux-woodcare-wb-sanding-sealer", slug: "dulux-woodcare-water-based-sanding-sealer", name: "Dulux Woodcare Diamond Tough Water-Based Sanding Sealer", brand: "Dulux",
    category: "Sanding Sealers", categorySlug: "sanding-sealers", subCategory: "Water-Based Sanding Sealer", image: "/images/products/dulux-woodcare-wb-sanding-sealer.webp", sizes: ["1L", "5L"], colors: [{ name: "Clear", hex: "#EDE6D8" }],
    shortDesc: "Premium water-based sanding sealer for interior and exterior wood with excellent sealing, filling and sanding properties. Fast curing, very good barrier properties and increases the load-bearing capacity of wooden surfaces. Low odour and environmentally friendly.",
    prices: { "5L": { colours: 30425 }, "1L": { colours: 6505 } },
    discountPct: 30,
    specs: { surfaces: "Interior & exterior wood sanded to a smooth finish (use Dulux Woodcare Grain Filler to fill grains)", dilution: "Up to 20% water depending on surface; can be tinted with Dulux Woodcare Water-Based Wood Stain", recoat: "30 mins between coats", coverage: "100 to 120 sq. ft. per litre", coats: "2 coats, brush or spray gun (one pass per coat when spraying)", note: "Stir well before use. Do not over-thin when mixing with water-based wood stain" },
  },
  {
    ...base, id: "jade-woodshield-sanding-sealer", slug: "jade-woodshield-sanding-sealer", name: "Jade Woodshield Water-Based Sanding Sealer", brand: "Jade",
    category: "Sanding Sealers", categorySlug: "sanding-sealers", subCategory: "Water-Based Sanding Sealer", image: "/images/products/jade-woodshield-sanding-sealer.webp", sizes: ["500ml", "1L", "4L"], colors: [{ name: "Clear", hex: "#EDE6D8" }],
    shortDesc: "Water-based, eco-friendly premium wood sealer from Colour Max Lanka (Australian technology). Self-levelling filler, sander and primer with excellent sealing, filling, levelling and sanding properties for all types of wooden surfaces. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 21740 }, "1L": { colours: 5550 }, "500ml": { colours: 3025 } },
    discountPct: 25,
    specs: { surfaces: "All wooden surfaces, fine sanded up to 180 grit and free of dust", dilution: "Thinning is not recommended", recoat: "1 to 2 hrs", coverage: "9 to 10 sq. m per litre", coats: "1 to 2 coats, sand each coat with 320 grit. Apply Jade Wood Stain first and finish with Jade Top Coat", colours: "Clear", note: "Shake well before use. Do not apply outside if rain is expected within 24 hrs" },
  },
  {
    ...base, id: "dulux-woodguard-stain", slug: "dulux-woodguard-water-based-stain", name: "Dulux WoodGuard Water-Based Exterior & Interior Stain", brand: "Dulux",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Stain", image: PENDING, sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Teak 121", hex: "#8F4929" }, { name: "Mahogany", hex: "#602F20" }, { name: "Jack", hex: "#A95924" }],
    shortDesc: "Ready-to-use water-based wood stain.",
    specs: { surfaces: "Well prepared smooth wood", dilution: "Ready-to-use", recoat: "30 mins", coverage: "Up to 150 sq. ft. per litre", colours: "Teak 121, Teak 221, Teak 321, Mahogany, Jack, Nadun, Ebony" },
    prices: { "4L": { colours: 22295 }, "1L": { colours: 5750 }, "500ml": { colours: 2960 } },
    discountPct: 30,
  },
  {
    ...base, id: "dulux-woodguard-topcoat", slug: "dulux-woodguard-water-based-topcoat", name: "Dulux WoodGuard Water-Based Exterior & Interior Topcoat", brand: "Dulux",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Top Coat", image: PENDING, sizes: ["500ml", "1L", "4L"], colors: [{ name: "Gloss (70%)", hex: "#F5F0E6" }, { name: "Semi Gloss (30%)", hex: "#EDE6D8" }, { name: "True Matt", hex: "#E5E0D6" }],
    shortDesc: "Diamond Tough water-based clear topcoat that protects interior and exterior wood from household stains, chemicals, abrasion and rain water. Low odour and environmentally friendly.",
    prices: { "4L": { colours: 34465 }, "1L": { colours: 10245 }, "500ml": { colours: 5295 } },
    discountPct: 30,
    specs: { surfaces: "Well prepared smooth wood", dilution: "4 parts product, 1 part water (20%)", recoat: "30 mins", coverage: "Up to 150 sq. ft. per litre", coats: "2 coats, brush or spray (one pass per coat when spraying)", colours: "Gloss (70%), Semi Gloss (30%) & True Matt (10%)" },
  },
  {
    ...base, id: "dulux-woodguard-deck-protector", slug: "dulux-woodguard-deck-furniture-protector", name: "Dulux WoodGuard Water-Based Exterior Deck & Furniture Protector", brand: "Dulux",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Protection", image: PENDING, sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "African Walnut", hex: "#6B3E26" }, { name: "Sunflower", hex: "#C88332" }, { name: "Burma Teak", hex: "#522D1D" }, { name: "Black Ash", hex: "#1A1A18" }],
    shortDesc: "3-in-1 sealer, stain and top coat — a highly abrasion-resistant water-based acrylic protector for timber decks, garden furniture and exterior timber facing high UV, salt spray and abrasion. The water-proofing film protects wood from decay, fungus and algae.",
    isOffer: true,
    prices: { "4L": { colours: 25415 }, "1L": { colours: 6880 }, "500ml": { colours: 4025 } },
    discountPct: 35,
    specs: { surfaces: "Well prepared smooth wood", dilution: "4 parts product, 1 part water (20%) for 1st coat only. No dilution for the 2nd and 3rd coat", recoat: "30 mins", coverage: "Up to 240 sq. ft. per litre", coats: "3 coats, brush application recommended. Shake well before use", colours: "African Walnut, Sunflower, Antique Pine, Mahogany, Burma Teak, Dark Palisander, Black Ash, Teak, Jack" },
  },
  {
    ...base, id: "dulux-woodguard-pu-floor", slug: "dulux-woodguard-pu-floor-coating", name: "Dulux WoodGuard Water-Based Interior PU Floor Coating", brand: "Dulux",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Floor Coating", image: PENDING, sizes: ["1L", "5L"], colors: [{ name: "Standard", hex: "#E5E7EB" }],
    shortDesc: "Water-based PU coating for interior wooden floors.",
    specs: { surfaces: "Well sanded smooth interior wooden surfaces", dilution: "1st coat with 20% water, 2nd & 3rd coat as is (no thinning)", recoat: "1 to 4 hrs depending on weather", coverage: "Up to 150 sq. ft. per litre" },
  },
  {
    ...base, id: "jat-sayerlack-wb-wood-stain", slug: "jat-sayerlack-water-based-wood-stain", name: "JAT Sayerlack Water-Based Penetrative & Preservative Wood Stain (AM549)", brand: "JAT Paints",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Stain", image: "/images/products/jat-sayerlack-wb-wood-stain.webp", sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Larch / Teak", hex: "#9A5B2E" }],
    shortDesc: "Italian Sayerlack water-based wood stain that penetrates and preserves exterior timber. Protects against rain, UV and sea salt spray, does not crack, peel or fade, and is self-levelling for easy DIY brushing. Odourless and environment friendly.",
    prices: { "4L": { colours: 21580 }, "1L": { colours: 5580 }, "500ml": { colours: 2890 } },
    discountPct: 30,
    specs: { surfaces: "Exterior timber sanded up to 180 grit (80, 120, 180)", dilution: "Do not mix with water", recoat: "1 to 4 hrs depending on weather", coverage: "50 g per sq. m per coat", coats: "2 coats, then 2 coats of AZ32 Exterior Top Coat. Light sand with 320 grit between coats", colours: "Larch / Teak", note: "Stir well before use" },
  },
  {
    ...base, id: "jat-sayerlack-wb-exterior-topcoat", slug: "jat-sayerlack-water-based-exterior-top-coat", name: "JAT Sayerlack Water-Based Exterior Top Coat (AZ32)", brand: "JAT Paints",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Top Coat", image: "/images/products/jat-sayerlack-wb-exterior-topcoat.webp", sizes: ["500ml", "1L", "2.5L", "5L"],
    colors: [{ name: "Gloss", hex: "#F5F0E6" }, { name: "Matt", hex: "#E5E0D6" }],
    shortDesc: "Italian Sayerlack water-based clear top coat for exterior wood, in gloss or matt. Protects against rain, UV and salt spray without cracking, peeling or fading.",
    prices: { "5L": { colours: 40670 }, "2.5L": { colours: 20440 }, "1L": { colours: 9730 }, "500ml": { colours: 5070 } },
    discountPct: 30,
    specs: { surfaces: "Exterior timber, over AM549 stain or bare sanded wood", dilution: "20% to 30% clean drinking water", recoat: "1 to 4 hrs depending on weather", coverage: "90 to 125 g per sq. m per coat", coats: "2 coats. Light sand with 320 grit between coats", colours: "Gloss & Matt" },
  },
  {
    ...base, id: "jat-sayerlack-af6050-floor-coating", slug: "jat-sayerlack-af6050-wooden-floor-coating", name: "JAT Sayerlack AF6050 WB 2-Pack Self-Priming Wooden Floor Top Coat", brand: "JAT Paints",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Floor Coating", image: "/images/products/jat-sayerlack-af6050-floor-coating.webp", sizes: ["1L", "5L"],
    colors: [{ name: "Clear", hex: "#EDE6D8" }],
    shortDesc: "Italian Sayerlack AF6050: a water-based, 2-pack self-priming top coat made for timber floors. Acts as its own primer, so it goes straight onto sanded wood, and gives a hard-wearing clear finish for heavy foot traffic.",
    prices: { "5L": { colours: 52500 }, "1L": { colours: 10760 } },
    discountPct: 25,
    specs: { surfaces: "Interior timber and parquet floors", colours: "Clear", note: "2-pack product: mix both components as directed on the pack before use" },
  },
  {
    ...base, id: "nippon-wb-wood-stain", slug: "nippon-water-based-wood-stain", name: "Nippon Paint Water-Based Wood Stain", brand: "Nippon Paint",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Stain", image: "/images/products/nippon-wb-wood-stain.webp", sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Teak", hex: "#9A5B2E" }, { name: "Mahogany", hex: "#602F20" }, { name: "Walnut", hex: "#4D3426" }],
    shortDesc: "Premium water-based wood stain from Nippon Paint (Japanese technology) in a wide range of colours. High quality transparent pigments enhance the natural beauty of wood and act as a barrier to UV rays that cause discolouration and decay. Anti-fungal, water repellent and lead safe.",
    prices: { "4L": { colours: 13130 }, "1L": { colours: 3460 }, "500ml": { colours: 1800 } },
    discountPct: 30,
    specs: { colours: "All colours, same price", surfaces: "Interior & exterior wood. Sand with 80, 120 then 180 grit; fill gaps with Nippon Wood Putty", dilution: "Ready to use", recoat: "4 to 5 hrs", coverage: "140 to 150 sq. ft. per litre per coat", coats: "2 coats (more to darken), light sand with 400 grit between coats. Finish with 2 coats of Nippon Water-Based Exterior Top Coat", note: "Brush, cloth rag or spray. Stir well before use; colours can be mixed for a custom shade" },
  },
  {
    ...base, id: "nippon-wb-exterior-top-coat", slug: "nippon-water-based-exterior-top-coat", name: "Nippon Paint Water-Based Exterior Top Coat (Gloss / Matt)", brand: "Nippon Paint",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Top Coat", image: "/images/products/nippon-wb-exterior-top-coat.webp", sizes: ["500ml", "1L", "2.5L", "5L"],
    colors: [{ name: "Gloss", hex: "#F5F0E6" }, { name: "Matt", hex: "#E5E0D6" }],
    shortDesc: "Premium water-based clear top coat from Nippon Paint that protects and enhances the natural beauty of interior and exterior wood. Resistant to UV, rain and sea breeze; no cracks, peeling or fading. Environmentally friendly and easy to apply.",
    prices: { "5L": { colours: 34150 }, "2.5L": { colours: 17520 }, "1L": { colours: 7520 }, "500ml": { colours: 3940 } },
    discountPct: 30,
    specs: { surfaces: "Interior & exterior wood sanded up to 180 grit, over Nippon Water-Based Wood Stain", dilution: "20% to 30% clean water", recoat: "4 to 5 hrs", coverage: "140 to 160 sq. ft. per litre per coat", coats: "2 coats, light sand with 400 grit between coats", colours: "Gloss & Matt" },
  },
  {
    ...base, id: "jat-masters-wb-primer-exm1500", slug: "jat-masters-water-based-primer-exm1500", name: "JAT Masters Water-Based Primer for Interior & Exterior (EXM1500)", brand: "JAT Paints",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Primer", image: "/images/products/jat-masters-wb-primer-exm1500.webp", sizes: ["500ml", "1L", "4L"], colors: [{ name: "Clear", hex: "#EDE6D8" }],
    shortDesc: "Masters by JAT: a thixotropic, high-build clear water-based primer for interior and exterior wood with better filling and easy sanding. Ideal for garden furniture, doors, windows and interior woodwork.",
    prices: { "4L": { colours: 32630 }, "1L": { colours: 8620 }, "500ml": { colours: 4790 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood sanded up to 120 grit (80, 120); fill joints and nail holes with JAT Wood Putty, then sand with 180 grit", recoat: "1 to 4 hrs between coats (longer the better)", coverage: "100 g per sq. m", coats: "1 coat over 2 coats of WM5400 stain (50 g/m²), then 2 coats of WB top coat (interior SFM1200, exterior WZ87)", colours: "Clear", note: "Sand the primer with 320 grit; use 400 grit for stain and top coats" },
  },
  {
    ...base, id: "jade-woodshield-wood-stain", slug: "jade-woodshield-wood-stain", name: "Jade Woodshield Interior & Exterior Wood Stain", brand: "Jade",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Stain", image: "/images/products/jade-woodshield-wood-stain.webp", sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Dark Teak", hex: "#5A3220" }],
    shortDesc: "Water-based, eco-friendly, high performance wood stain from Colour Max Lanka (Australian technology) for interior and exterior wood. A long-lasting colour enhancer with optimum colour retention, durability and block resistance. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 14790 }, "1L": { colours: 3810 }, "500ml": { colours: 2155 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood, fine sanded up to 180 grit", dilution: "Thinning is not recommended", recoat: "1 to 2 hrs", coverage: "10 to 11 sq. m per litre", coats: "2 to 3 coats, light sand with 320 grit between coats. Finish with Jade Top Coat", colours: "Dark Teak", note: "Shake well before use. Do not apply outside if rain is expected within 24 hrs" },
  },
  {
    ...base, id: "jade-woodshield-top-coat", slug: "jade-woodshield-top-coat", name: "Jade Woodshield Top Coat (Gloss / Matt)", brand: "Jade",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Top Coat", image: "/images/products/jade-woodshield-top-coat.webp", sizes: ["500ml", "1L", "4L"],
    colors: [{ name: "Gloss", hex: "#F5F0E6" }, { name: "Matt", hex: "#E5E0D6" }],
    shortDesc: "Water-based, eco-friendly clear top coat from Colour Max Lanka for interior and exterior wood. Self-levelling for long-lasting beauty, durability, water resistance and colour retention. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 30750 }, "1L": { colours: 7850 }, "500ml": { colours: 4200 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood, over Jade Wood Stain", dilution: "Exterior: 3 parts paint to 1 part water. Interior: 9 parts paint to 1 part water", recoat: "2 hrs", coverage: "9 to 10 sq. m per litre", coats: "2 coats, light sand with 320 grit between coats", colours: "Gloss & Matt", note: "Re-applying the exterior top coat every 1½ years gives a service life of up to 6 years. Do not apply outside if rain is expected within 24 hrs" },
  },
  {
    ...base, id: "jade-woodshield-floor-top-coat", slug: "jade-woodshield-floor-top-coat", name: "Jade Woodshield Water-Based Floor Top Coat", brand: "Jade",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Floor Coating", image: "/images/products/jade-woodshield-floor-top-coat.webp", sizes: ["500ml", "1L", "4L"], colors: [{ name: "Clear", hex: "#EDE6D8" }],
    shortDesc: "Water-based, eco-friendly clear floor top coat from Colour Max Lanka for wooden floors. Self-levelling for long-lasting beauty, durability, water resistance and colour retention. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 31150 }, "1L": { colours: 9540 }, "500ml": { colours: 5045 } },
    discountPct: 25,
    specs: { surfaces: "Wooden floors, over Jade Wood Stain / Sanding Sealer", dilution: "Interior: 9 parts paint to 1 part water. Exterior: 3 parts paint to 1 part water", recoat: "2 hrs", coverage: "9 to 10 sq. m per litre", coats: "2 coats, light sand with 320 grit between coats", colours: "Clear", note: "Do not apply outside if rain is expected within 24 hrs" },
  },
  {
    ...base, id: "jade-woodshield-all-in-one", slug: "jade-woodshield-all-in-one", name: "Jade Woodshield All in One (Stain + Top Coat)", brand: "Jade",
    category: "Water-Based Wood Coatings", categorySlug: "water-based-wood-coatings", subCategory: "Wood Protection", image: "/images/products/jade-woodshield-all-in-one.webp", sizes: ["4L"],
    colors: [{ name: "Burma Teak", hex: "#522D1D" }],
    shortDesc: "Water-based, eco-friendly stain and top coat in one from Colour Max Lanka (Australian technology). A self-levelling coat giving long-lasting beauty, durability, water resistance and colour retention for exterior and interior wood. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 18250 } },
    specs: { surfaces: "Exterior & interior wood, fine sanded up to 180 grit", dilution: "1st coat 10% to 20% water; 2nd coat 5% to 20% if needed", recoat: "1 to 2 hrs", coverage: "10 to 11 sq. m per litre", coats: "2 to 3 coats, light sand with 320 grit between coats", colours: "Burma Teak", note: "Re-applying every 1½ years gives a service life of up to 6 years. Do not apply if rain is expected within 24 hrs" },
  },
  {
    ...base, id: "jade-masoguard-wet-look-paving-sealer", slug: "jade-masoguard-wet-look-paving-sealer", name: "Jade Masoguard Wet Look Paving Sealer", brand: "Jade",
    category: "Floor Paints", categorySlug: "floor-paints", subCategory: "Paving Sealer", image: PENDING, sizes: ["500ml", "1L", "4L"], colors: [{ name: "Clear (Wet Look)", hex: "#D9D4CC" }],
    shortDesc: "Water-based, eco-friendly, hard-wearing masonry sealer from Jade (Colour Max Lanka) with a rich wet-look finish. Resists household chemicals, algae and fungal growth, efflorescence, dirt pickup, hot tyre marks and salt spray. Low VOC, UV protection, no added lead.",
    prices: { "4L": { colours: 19150 }, "1L": { colours: 4950 }, "500ml": { colours: 2725 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior bare masonry, concrete, paving, asbestos and clay surfaces, clean and dry", dilution: "1st coat: 4 parts sealer to 1 part water. 2nd coat: do not dilute", recoat: "Touch dry in 45 mins at 25°C; full cure up to 24 hrs (avoid heavy traffic)", coverage: "6 to 8 sq. m per litre", coats: "2 to 3 coats on porous surfaces, 2 on smooth. Low pressure spray, brush or roller", colours: "Clear (wet look)", note: "Shake well. Re-applying every year gives a service life of up to 5 years. Do not apply outside if rain is expected within 24 hrs" },
  },
  // ---------------- Enamel ----------------
  {
    ...base, id: "dulux-stellar-enamel", slug: "dulux-stellar-high-gloss-enamel", name: "Dulux Stellar High Gloss Enamel", brand: "Dulux",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Gloss Enamel", image: `${P}dulux-stellar-enamel.webp`, sizes: ["500ml", "1L", "4L"], isFeatured: true,
    shortDesc: "Solvent-based high gloss enamel with Diamond Strong formula for a long-lasting mirror-like finish on wood and metal.",
    prices: { "4L": { white: 14990, colours: 14690 }, "1L": { white: 4100, colours: 4000 }, "500ml": { white: 2360, colours: 2350 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood and metal", dilution: "Usually not needed; up to 20% with Dulux Thinner 850-8 or Mineral Turpentine", recoat: "Touch dry 2-4 hrs, recoat 16-24 hrs", coverage: "200-220 sq. ft. per litre", coats: "2 coats", note: "Specs from the pack label." },
  },
  {
    ...base, id: "dulux-superkote-enamel", slug: "dulux-superkote-super-gloss-enamel", name: "Dulux SuperKote Super Gloss Enamel", brand: "Dulux",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Gloss Enamel", image: `${P}dulux-superkote-enamel.webp`, sizes: ["500ml", "1L", "4L"],
    shortDesc: "High gloss enamel with a mirror-like finish, high opacity and fast drying for wood and metal.",
    prices: { "4L": { white: 13645, colours: 12850 }, "1L": { white: 3625, colours: 3410 }, "500ml": { white: 1990, colours: 1915 } },
    discountPct: 22,
    specs: { surfaces: "Interior & exterior wood and metal", dilution: "Up to 20% (4 parts paint, 1 part Dulux Thinner 850-8 or Mineral Turpentine)", recoat: "Touch dry 2-4 hrs", coverage: "Up to 220 sq. ft. per litre", coats: "2 coats", note: "Prime wood with Dulux Wood Aluminium Sealer, metal with Dulux Stellar QD Zinc Phosphate Primer." },
  },
  {
    ...base, id: "multilac-premium-gloss-enamel", slug: "multilac-premium-gloss-enamel", name: "Multilac Premium Gloss Enamel", brand: "Multilac",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Gloss Enamel", image: `${P}multilac-premium-gloss-enamel.webp`, sizes: ["500ml", "1L", "4L"], isOffer: true,
    shortDesc: "Alkyd gloss enamel for wood and metal with long-lasting shine. Lead safe.",
    prices: { "4L": { white: 12290, colours: 11790 }, "1L": { white: 3490, colours: 3290 }, "500ml": { white: 1990, colours: 1890 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood and metal", coverage: "16-18 m² per litre", coats: "2 coats", note: "Specs from the pack label." },
  },
  {
    ...base, id: "multilac-premium-matt-enamel", slug: "multilac-premium-matt-enamel", name: "Multilac Premium Matt Enamel", brand: "Multilac",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Matt Enamel", image: `${P}multilac-premium-matt-enamel.webp`, sizes: ["500ml", "1L", "4L"], colors: [{ name: "Cool Blue", hex: "#9CC9CB" }, { name: "Buttermilk", hex: "#F3DFA6" }],
    shortDesc: "Alkyd matt enamel for wood and metal with a smooth, low-sheen finish. Lead safe.",
    prices: { "4L": { colours: 11990 }, "1L": { colours: 3590 }, "500ml": { colours: 1990 } },
    discountPct: 25,
    specs: { surfaces: "Interior & exterior wood and metal", coverage: "16-18 m² per litre", coats: "2 coats", note: "Specs from the pack label." },
  },
  {
    ...base, id: "dulux-bright-aluminium", slug: "dulux-bright-aluminium", name: "Dulux Bright Aluminium", brand: "Dulux",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Aluminium Paint", image: PENDING, sizes: ["500ml", "1L", "4L"], colors: [{ name: "Standard", hex: "#C0C4C8" }],
    shortDesc: "Dulux bright aluminium finish for metal and wood.",
    prices: { "4L": { white: 16275 }, "1L": { white: 4530 }, "500ml": { white: 2500 } },
    discountPct: 10,
  },
  {
    ...base, id: "multilac-bright-aluminium", slug: "multilac-bright-aluminium", name: "Multilac Bright Aluminium", brand: "Multilac",
    category: "Enamel Paints", categorySlug: "enamel-paints", subCategory: "Aluminium Paint", image: `${P}multilac-bright-aluminium.webp`, sizes: ["500ml", "1L", "4L"], colors: [{ name: "Standard", hex: "#C0C4C8" }],
    shortDesc: "Heat and rust resistant bright aluminium paint for metal and wood, interior and exterior. Lead safe.",
    prices: { "4L": { white: 13490 }, "1L": { white: 3890 }, "500ml": { white: 2190 } },
    discountPct: 20,
    specs: { surfaces: "Metal and wood, interior & exterior", coverage: "14-16 m² per litre", note: "Specs from the pack label." },
  },
  // ---------------- Waterproofing ----------------
  {
    ...base, id: "dulux-aquatech-damp-protect", slug: "dulux-aquatech-damp-protect", name: "Dulux AquaTech Damp Protect", brand: "Dulux",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Exterior Waterproofing", image: `${P}dulux-aquatech-damp-protect.webp`, sizes: ["1L", "4L", "10L", "20L"], isFeatured: true,
    shortDesc: "Premium 8-in-1 waterproofing top coat for exterior vertical walls with HydroResist technology.",
    prices: { "20L": { white: 59000 }, "10L": { white: 31970, colours: 31970, coloursSale: 23978 }, "4L": { white: 13200, colours: 13500, coloursSale: 10125 }, "1L": { white: 3470, colours: 3550, coloursSale: 2663 } },
    discountPct: 30,
    specs: { surfaces: "Exterior vertical walls", dilution: "Primer coat 25%, finish coats 10% with water", recoat: "4-6 hrs", coats: "1 primer coat + 1-2 finish coats", note: "Clean thoroughly and treat algae with Dulux Fungicidal Wash first. Colours: 25% off, Brilliant White: 30% off." },
  },
  {
    ...base, id: "multilac-3in1-waterproofing", slug: "multilac-3in1-waterproofing", name: "Multilac 3 in 1 Waterproofing Paint", brand: "Multilac",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Interior & Exterior", image: `${P}multilac-3in1-waterproofing.webp`, sizes: ["1L", "4L", "10L", "20L"], isOffer: true,
    shortDesc: "All-in-one waterproofing super brilliant white for exterior and interior walls, bathrooms and roofs. Nano UVR Plus with heat shield.",
    prices: { "20L": { white: 52990, colours: 52990 }, "10L": { white: 27190, colours: 27190 }, "4L": { white: 11490, colours: 11490 }, "1L": { white: 3390, colours: 3390 } },
    discountPct: 40,
    specs: { surfaces: "Walls, bathrooms, roofs and concrete surfaces", recoat: "4-6 hrs", coverage: "6-9 m² per litre", note: "Prime with Multilac Alkali Resistant Primer. Specs from the pack label." },
  },
  {
    ...base, id: "causeway-aqua-safe", slug: "asian-paints-causeway-aqua-safe", name: "Asian Paints Causeway SmartCare Aqua Safe", brand: "Causeway Paint",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Exterior Waterproofing", image: `${P}causeway-aqua-safe.webp`, sizes: ["1L", "4L", "10L", "20L"],
    shortDesc: "Premium 6-in-1 exterior waterproofing with Rain Guard technology, anti-dirt and algae resistance. 3 year waterproofing warranty.",
    prices: { "20L": { white: 52100 }, "10L": { white: 27100 }, "4L": { white: 11250 }, "1L": { white: 3050 } },
    discountPct: 35,
    specs: { surfaces: "Exterior walls", dilution: "20% with water", recoat: "4-6 hrs", coverage: "8-9 m² per litre per coat", coats: "2-3 coats", note: "Do not apply when humidity exceeds 85%. Specs from the pack label." },
  },
  {
    ...base, id: "wapp-waterproofing", slug: "wapp-ultimate-waterproofing-paint", name: "WAPP The Ultimate Waterproofing Paint", brand: "WAPP",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Waterproofing", image: `${P}wapp-waterproofing.webp`, sizes: ["1L", "4L", "10L", "20L"],
    colors: [{ name: "Brilliant White", hex: "#FFFFFF" }, ...WAPP_COLOURS.filter((c) => c.name !== "Brilliant White").map((c) => ({ name: c.name, hex: c.hex }))],
    shortDesc: "Water-based acrylic waterproofing for blind walls, parapet walls, terraces and concrete surfaces. Truly Sri Lankan.",
    prices: { "20L": { white: 60880, colours: 54180 }, "10L": { white: 31060, colours: 27620 }, "4L": { white: 12880, colours: 11580 }, "1L": { white: 3380, colours: 3060 } },
    discountPct: 30,
    specs: { surfaces: "Blind walls, parapet walls, terraces and concrete surfaces", dilution: "1st coat 2:1 paint:water, 2nd & 3rd coats 3:1", recoat: "About 6 hrs; keep dry from water for 72 hrs", coverage: "40-50 sq. ft. per litre (smooth surface)", coats: "3 coats", note: "Specs from the pack label." },
  },
  {
    ...base, id: "thames-aquaseale", slug: "thames-aquaseale-weather-coat", name: "Thames Aquaseale Weather Coat", brand: "Thames",
    category: "Waterproofing Paints", categorySlug: "waterproofing-paints", subCategory: "Waterproofing", image: `${P}thames-aquaseale.webp`, sizes: ["1L", "4L", "10L", "20L"], isOffer: true,
    shortDesc: "3-in-1 water repellent coating: waterproofing, weather shield and fungus-resistant roofing paint.",
    prices: { "20L": { white: 59620, colours: 59620 }, "10L": { white: 30360, colours: 30360 }, "4L": { white: 12760, colours: 12760 }, "1L": { white: 3290, colours: 3290 } },
    discountPct: 50,
    specs: { surfaces: "Roofs (asbestos/tile), concrete, water tanks and exterior walls", dilution: "1st coat 2:1 paint:water, 2nd & 3rd coats 3:1", recoat: "4-6 hrs; keep dry from water for 72 hrs", coverage: "100-120 sq. ft. per litre", coats: "3 coats", note: "Specs from the pack label." },
  },
  // ---------------- Roofing ----------------
  {
    ...base, id: "dulux-weathershield-roof", slug: "dulux-weathershield-roof", name: "Dulux Weathershield Roof", brand: "Dulux",
    category: "Roofing Paints", categorySlug: "roofing-paints", subCategory: "Roof Paint (Water Based)", image: `${P}dulux-weathershield-roof.webp`, sizes: ["1L", "4L", "10L"], isFeatured: true,
    colors: [{ name: "Autumn Red", hex: "#9B3324" }],
    shortDesc: "Premium 100% acrylic water-based roof paint. Repels rain, fights fungus, UV protect colour lock technology.",
    prices: { "10L": { colours: 29900 }, "4L": { colours: 12050 }, "1L": { colours: 3155 } },
    discountPct: 25,
    specs: { surfaces: "Old and new cement fibre sheets, roof tiles and concrete roofs (not for new glazed tiles)", dilution: "4 parts paint, 1 part water (20%)", coats: "Primer: 1 coat Dulux Exterior/Interior Sealer, finish: 1-2 coats", coverage: "Up to 110 sq. ft. per litre", note: "Clean thoroughly and treat algae with Dulux Fungicidal Wash. Do not apply in wet weather. All colours, water base." },
  },
  {
    ...base, id: "nippon-roofing-paint", slug: "nippon-nippolac-roofing-paint", name: "Nippon Paint Nippolac Roofing Paint (W/B)", brand: "Nippon Paint",
    category: "Roofing Paints", categorySlug: "roofing-paints", subCategory: "Roof Paint (Water Based)", image: `${P}nippon-roofing-paint.webp`, sizes: ["1L", "4L", "10L"],
    colors: [{ name: "Red", hex: "#B23A2E" }],
    shortDesc: "Low sheen elastomeric acrylic roof paint that resists fungal and algal growth, fading, flaking and harsh tropical weather.",
    prices: { "10L": { colours: 25210 }, "4L": { colours: 10430 }, "1L": { colours: 2890 } },
    discountPct: 30,
    specs: { surfaces: "Roof tiles, cement fibre sheets and roofing surfaces", coverage: "120-140 sq. ft. per litre", colours: "Clay, Green, Torrid Blue, Tile Red, Red", note: "Water base. Also packed in 20L (contact for price)." },
  },
  // ---------------- Wall fillers ----------------
  {
    ...base, id: "dulux-acrylic-wall-filler", slug: "dulux-acrylic-wall-filler", name: "Dulux Acrylic Wall Filler", brand: "Dulux",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Dulux acrylic wall filler for a smooth base before painting.",
    prices: { "20L": { white: 14430 }, "10L": { white: 8300 }, "4L": { white: 3350 }, "1L": { white: 1090 } },
    discountPct: 30,
  },
  {
    ...base, id: "dulux-superkote-wall-filler", slug: "dulux-superkote-wall-filler", name: "Dulux SuperKote Wall Filler", brand: "Dulux",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Dulux SuperKote wall filler for smoothing interior and exterior walls.",
    prices: { "20L": { white: 10840 }, "10L": { white: 5790 }, "4L": { white: 2420 }, "1L": { white: 705 } },
    discountPct: 30,
    specs: { dilution: "20-25% with water", recoat: "2-4 hrs", coverage: "110-180 sq. ft. per litre", note: "Specs from the pack label." },
  },
  {
    ...base, id: "multilac-acrylic-wall-filler", slug: "multilac-acrylic-wall-filler", name: "Multilac Acrylic Wall Filler (Interior)", brand: "Multilac",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Multilac acrylic wall filler for interior walls.",
    prices: { "20L": { white: 13990 }, "10L": { white: 7590 }, "4L": { white: 3390 }, "1L": { white: 1090 } },
    discountPct: 40,
  },
  {
    ...base, id: "multilac-exterior-wall-filler", slug: "multilac-exterior-wall-filler", name: "Multilac Exterior Wall Filler", brand: "Multilac",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Multilac wall filler for exterior walls.",
    prices: { "20L": { white: 15990 }, "10L": { white: 8590 }, "4L": { white: 3790 }, "1L": { white: 1390 } },
    discountPct: 40,
  },
  {
    ...base, id: "sf-wall-filler", slug: "sf-wall-filler", name: "SF Interior & Exterior Wall Filler", brand: "SF",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "SF Eco wall filler for interior and exterior walls.",
    prices: { "20L": { white: 13500 }, "10L": { white: 7400 }, "4L": { white: 3100 }, "1L": { white: 925 } },
    discountPct: 40,
    specs: { dilution: "20-30% with water", recoat: "15 mins to 1 hr", coverage: "12-14 m² per litre", note: "Specs from the pack label." },
  },
  {
    ...base, id: "nippon-wall-filler", slug: "nippon-wall-filler", name: "Nippon Paint Wall Filler", brand: "Nippon Paint",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: PENDING, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Nippon interior wall filler that seals and smooths walls before painting.",
    prices: { "20L": { white: 12940 }, "10L": { white: 7250 }, "4L": { white: 2990 }, "1L": { white: 890 } },
    discountPct: 30,
    specs: { surfaces: "Interior walls", note: "Reduces absorption and saves on the first top coat." },
  },
  {
    ...base, id: "causeway-wall-filler", slug: "causeway-wall-filler", name: "Asian Paints Causeway Acrylic Wall Filler", brand: "Causeway Paint",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: `${P}causeway-wall-filler.webp`, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Acrylic wall filler undercoat for interior walls: better whiteness, no chalking, better filling and hiding.",
    prices: { "20L": { white: 13100 }, "10L": { white: 7200 }, "4L": { white: 3150 }, "1L": { white: 1000 } },
    discountPct: 30,
    specs: { surfaces: "Interior walls (undercoat)", dilution: "40% with water", coats: "1 coat by brush or roller", coverage: "12-15 m² per litre", note: "Let new plaster cure 28 days. Specs from the pack label." },
  },
  {
    ...base, id: "universal-wall-filler", slug: "universal-wall-filler", name: "Universal Wall Filler", brand: "Universal Paint",
    category: "Wall Fillers", categorySlug: "wall-fillers", subCategory: "Wall Filler", image: `${P}universal-wall-filler.webp`, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Universal Paints wall filler that reduces paint consumption and gives a smooth base. Not for exterior walls.",
    prices: { "20L": { white: 10150 }, "10L": { white: 5540 }, "4L": { white: 2280 }, "1L": { white: 740 } },
    discountPct: 30,
    specs: { surfaces: "Interior walls (not recommended for exterior walls)", dilution: "4 parts filler, 1 part water", coverage: "120-180 sq. ft. per litre", note: "Apply by brush or roller on a clean, dry surface. Specs from the pack label." },
  },
  // ---------------- Primers & sealers ----------------
  {
    ...base, id: "dulux-crack-bridging-primer", slug: "dulux-weathershield-crack-bridging-wall-primer", name: "Dulux Weathershield Crack Bridging Wall Primer", brand: "Dulux",
    category: "Primers", categorySlug: "primers", subCategory: "Wall Primer", image: `${P}dulux-crack-bridging-primer.webp`, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Crack bridging wall primer that prevents moisture penetration, resists alkali attack, enhances colour and improves coverage by 30%.",
    prices: { "20L": { white: 75965 }, "10L": { white: 40165 }, "4L": { white: 16310 }, "1L": { white: 3045 } },
    discountPct: 10,
    specs: { surfaces: "Exterior walls", dilution: "Up to 5% with water", coverage: "4.5-6.5 m² per litre", note: "Roller application recommended. Specs from the pack label." },
  },
  {
    ...base, id: "dulux-interior-exterior-sealer", slug: "dulux-interior-exterior-sealer", name: "Dulux Exterior/Interior Sealer", brand: "Dulux",
    category: "Primers", categorySlug: "primers", subCategory: "Sealer", image: `${P}dulux-exterior-interior-sealer.webp`, sizes: ["1L", "4L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Water-based masonry sealer for new and previously painted walls with good alkali and efflorescence resistance.",
    prices: { "20L": { white: 52035 }, "4L": { white: 11610 }, "1L": { white: 3045 } },
    discountPct: 20,
    specs: { surfaces: "Exterior & interior masonry: brickwork, plaster, cement and asbestos (fully dry)", dilution: "Usually not needed; up to 1 part water to 20 parts sealer (5%)", coverage: "Up to 110 sq. ft. per litre", note: "Specs from the pack label." },
  },
  {
    ...base, id: "multilac-speed-primer", slug: "multilac-3in1-speed-primer", name: "Multilac 3 in 1 Alkali Resistant Speed Primer", brand: "Multilac",
    category: "Primers", categorySlug: "primers", subCategory: "Wall Primer", image: `${P}multilac-speed-primer.webp`, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }], isOffer: true,
    shortDesc: "Alkali resistant speed primer for interior and exterior walls, concrete and plaster. Prevents white patches on walls. Lead safe.",
    prices: { "20L": { white: 30990 }, "10L": { white: 16090 }, "4L": { white: 6490 }, "1L": { white: 1590 } },
    discountPct: 40,
    specs: { surfaces: "Interior & exterior walls, concrete and plaster", coverage: "8-10 m² per litre", note: "Specs from the pack label." },
  },
  {
    ...base, id: "nippon-exterior-sealer", slug: "nippon-exterior-sealer", name: "Nippon Paint Nippolac Exterior Sealer", brand: "Nippon Paint",
    category: "Primers", categorySlug: "primers", subCategory: "Sealer", image: `${P}nippon-exterior-sealer.webp`, sizes: ["1L", "4L", "10L", "20L"], colors: [{ name: "White", hex: "#F4F4F2" }],
    shortDesc: "Water-based 100% acrylic primer with excellent resistance to efflorescence, alkali and harsh weather. Recommended under roofing paint.",
    prices: { "20L": { white: 28730 }, "10L": { white: 15210 }, "4L": { white: 6980 }, "1L": { white: 1790 } },
    discountPct: 25,
    specs: { surfaces: "Plastered walls, roofing sheets and tiles", note: "Water based primer (for roofing)." },
  },
];

export const lkr = (n: number) => `Rs. ${n.toLocaleString("en-LK")}`;

export function priceRange(p: Real): string {
  if (!p.prices) return "Contact for Price";
  const all = Object.values(p.prices).flatMap((v) => [v.white, v.colours]).filter((x): x is number => !!x);
  if (!all.length) return "Contact for Price";
  const d = p.discountPct ?? 0;
  const min = Math.min(...all) * (1 - d / 100);
  return `From ${lkr(Math.round(min))}`;
}

for (const p of REAL_PRODUCTS) p.priceLabel = priceRange(p);
