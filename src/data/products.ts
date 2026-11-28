import catBoots from "@/assets/cat-boots.jpg";
import catHigh from "@/assets/cat-high.jpg";
import catLow from "@/assets/cat-low.jpg";
import catShoes from "@/assets/cat-shoes.jpg";
import catSpecial from "@/assets/cat-special.jpg";
import bastion from "@/assets/prod-bastion-high.jpg";
import forge from "@/assets/prod-forge-mid.jpg";
import hydro from "@/assets/prod-hydro.jpg";
import rigger from "@/assets/prod-rigger.jpg";
import sentinelLow from "@/assets/prod-sentinel-low.jpg";
import sentinelSuede from "@/assets/prod-sentinel-suede.jpg";
import terrain from "@/assets/prod-terrain.jpg";
import volt from "@/assets/prod-volt.jpg";
import techSole from "@/assets/tech-sole.jpg";
import techToe from "@/assets/tech-toe.jpg";

export type Category = {
  slug: string;
  title: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "industrial-safety-shoes",
    title: "Industrial Safety Shoes",
    description: "Everyday protective footwear for plant floors, workshops and assembly lines.",
    image: catShoes,
  },
  {
    slug: "safety-boots",
    title: "Safety Boots",
    description: "Heavier-duty boots for outdoor sites, rough ground and demanding shifts.",
    image: catBoots,
  },
  {
    slug: "low-ankle",
    title: "Low Ankle Safety Shoes",
    description: "Lighter low-cut styles for supervisors, logistics teams and long walking days.",
    image: catLow,
  },
  {
    slug: "high-ankle",
    title: "High Ankle Safety Shoes",
    description: "Added ankle coverage and support for uneven surfaces and heavy work.",
    image: catHigh,
  },
  {
    slug: "specialized",
    title: "Specialized Safety Footwear",
    description: "Purpose-built styles for wet, chemical and electrical work areas.",
    image: catSpecial,
  },
];

export type Product = {
  slug: string;
  name: string;
  sku: string;
  category: string;
  summary: string;
  description: string;
  /** Model-specific features. Only list what applies to this model. */
  features: string[];
  specs: { label: string; value: string }[];
  sizes: string;
  colours: string[];
  industries: string[];
  image: string;
  gallery: { src: string; alt: string }[];
  featured: boolean;
};

/**
 * PLACEHOLDER catalogue. Names, SKUs and specifications are demonstration data
 * and must be replaced with the actual SKEEDO product range and datasheets.
 */
export const products: Product[] = [
  {
    slug: "sentinel-low-sk-1101",
    name: "Sentinel Low",
    sku: "SK-1101",
    category: "low-ankle",
    summary: "A low-cut leather safety shoe for long shifts on plant and warehouse floors.",
    description:
      "Sentinel Low pairs a full-grain leather upper with a protective toe cap and a slip-resistant sole. Its low profile keeps weight down for teams who spend the day on their feet.",
    features: ["Protective toe cap", "Leather upper", "Slip-resistant outsole", "Cushioned insole"],
    specs: [
      { label: "Upper", value: "Full-grain leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "Dual-density PU" },
      { label: "Closure", value: "Lace-up" },
      { label: "Ankle height", value: "Low" },
    ],
    sizes: "UK 5 to 12",
    colours: ["Black"],
    industries: ["manufacturing", "warehousing-logistics", "pharmaceuticals"],
    image: sentinelLow,
    gallery: [
      { src: sentinelLow, alt: "Sentinel Low safety shoe, side view" },
      { src: catLow, alt: "Low ankle safety shoe on a steel surface" },
      { src: techToe, alt: "Close-up of toe stitching" },
    ],
    featured: true,
  },
  {
    slug: "forge-mid-sk-1205",
    name: "Forge Mid",
    sku: "SK-1205",
    category: "industrial-safety-shoes",
    summary: "A mid-cut all-rounder built for fabrication shops and assembly lines.",
    description:
      "Forge Mid is the general-purpose model in the range: a padded collar, protective toe and a lugged sole for mixed indoor and yard work.",
    features: ["Protective toe cap", "Padded collar", "Lugged outsole", "Reinforced stitching"],
    specs: [
      { label: "Upper", value: "Buff leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "Dual-density PU" },
      { label: "Closure", value: "Lace-up" },
      { label: "Ankle height", value: "Mid" },
    ],
    sizes: "UK 5 to 12",
    colours: ["Black", "Black / Orange stitch"],
    industries: ["manufacturing", "construction", "warehousing-logistics"],
    image: forge,
    gallery: [
      { src: forge, alt: "Forge Mid safety shoe, side view" },
      { src: catShoes, alt: "Industrial safety shoe on a concrete plinth" },
      { src: techSole, alt: "Close-up of outsole tread" },
    ],
    featured: true,
  },
  {
    slug: "bastion-high-sk-2310",
    name: "Bastion High",
    sku: "SK-2310",
    category: "high-ankle",
    summary: "A high-ankle boot with extra coverage for heavy and uneven work areas.",
    description:
      "Bastion High extends above the ankle with a padded collar and metal eyelets for a secure fit. It suits sites where footing changes through the day.",
    features: ["Protective toe cap", "High-ankle support", "Deep-tread outsole", "Padded tongue"],
    specs: [
      { label: "Upper", value: "Full-grain leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "PU / rubber" },
      { label: "Closure", value: "Lace-up, metal eyelets" },
      { label: "Ankle height", value: "High" },
    ],
    sizes: "UK 6 to 12",
    colours: ["Black"],
    industries: ["construction", "mining", "oil-gas"],
    image: bastion,
    gallery: [
      { src: bastion, alt: "Bastion High safety boot, side view" },
      { src: catHigh, alt: "High ankle safety boot on a stone block" },
      { src: techSole, alt: "Close-up of outsole tread" },
    ],
    featured: true,
  },
  {
    slug: "terrain-boot-sk-3402",
    name: "Terrain Boot",
    sku: "SK-3402",
    category: "safety-boots",
    summary: "A nubuck work boot with a heavy lug sole for outdoor and yard work.",
    description:
      "Terrain Boot is made for rough ground. A nubuck upper, protective toe and aggressive tread make it a dependable choice for site crews.",
    features: ["Protective toe cap", "Nubuck upper", "Heavy lug outsole", "Cushioned insole"],
    specs: [
      { label: "Upper", value: "Nubuck leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "Rubber" },
      { label: "Closure", value: "Lace-up" },
      { label: "Ankle height", value: "Mid" },
    ],
    sizes: "UK 6 to 12",
    colours: ["Tan"],
    industries: ["construction", "mining", "oil-gas"],
    image: terrain,
    gallery: [
      { src: terrain, alt: "Terrain Boot, side view" },
      { src: catBoots, alt: "Tan safety work boots on concrete" },
      { src: techSole, alt: "Close-up of outsole tread" },
    ],
    featured: true,
  },
  {
    slug: "rigger-pull-on-sk-3408",
    name: "Rigger Pull-On",
    sku: "SK-3408",
    category: "safety-boots",
    summary: "A pull-on rigger boot that goes on and off quickly between work areas.",
    description:
      "Rigger Pull-On has side pull loops and a roomy shaft for easy entry. It is a practical option for crews moving between yard and plant.",
    features: ["Protective toe cap", "Pull-on design", "Oil-resistant outsole"],
    specs: [
      { label: "Upper", value: "Leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "Rubber" },
      { label: "Closure", value: "Pull-on" },
      { label: "Ankle height", value: "High" },
    ],
    sizes: "UK 6 to 12",
    colours: ["Dark Brown"],
    industries: ["oil-gas", "mining", "construction"],
    image: rigger,
    gallery: [
      { src: rigger, alt: "Rigger Pull-On boot, side view" },
      { src: techToe, alt: "Close-up of toe stitching" },
    ],
    featured: true,
  },
  {
    slug: "hydro-guard-sk-4501",
    name: "Hydro Guard",
    sku: "SK-4501",
    category: "specialized",
    summary: "A tall PVC safety gumboot for wet floors and wash-down areas.",
    description:
      "Hydro Guard is a moulded, knee-height boot for wet process areas. The one-piece construction is easy to clean between shifts.",
    features: ["Protective toe cap", "Waterproof moulded upper", "Deep-tread outsole"],
    specs: [
      { label: "Upper", value: "Moulded PVC" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "PVC" },
      { label: "Closure", value: "Pull-on" },
      { label: "Ankle height", value: "Knee" },
    ],
    sizes: "UK 6 to 11",
    colours: ["Black"],
    industries: ["chemical", "pharmaceuticals", "mining"],
    image: hydro,
    gallery: [
      { src: hydro, alt: "Hydro Guard gumboot, side view" },
      { src: catSpecial, alt: "Safety gumboots on a wet floor" },
    ],
    featured: true,
  },
  {
    slug: "sentinel-suede-sk-1108",
    name: "Sentinel Suede",
    sku: "SK-1108",
    category: "low-ankle",
    summary: "A low-cut suede safety shoe for supervisors and lighter-duty roles.",
    description:
      "Sentinel Suede shares the Sentinel sole unit with a softer suede upper and a toe bumper, for teams who split time between office and floor.",
    features: ["Protective toe cap", "Suede upper", "Slip-resistant outsole"],
    specs: [
      { label: "Upper", value: "Suede leather" },
      { label: "Toe protection", value: "Steel toe cap" },
      { label: "Sole", value: "Dual-density PU" },
      { label: "Closure", value: "Lace-up" },
      { label: "Ankle height", value: "Low" },
    ],
    sizes: "UK 5 to 11",
    colours: ["Grey"],
    industries: ["warehousing-logistics", "manufacturing", "electrical"],
    image: sentinelSuede,
    gallery: [
      { src: sentinelSuede, alt: "Sentinel Suede safety shoe, side view" },
      { src: techSole, alt: "Close-up of outsole tread" },
    ],
    featured: false,
  },
  {
    slug: "volt-shield-sk-4507",
    name: "Volt Shield",
    sku: "SK-4507",
    category: "specialized",
    summary: "An ankle boot with a non-metallic toe, intended for electrical work areas.",
    description:
      "Volt Shield is designed around a non-metallic toe cap and a thick rubber sole. Electrical ratings must be confirmed from the model datasheet before selection.",
    features: ["Non-metallic toe cap", "Leather upper", "Thick rubber outsole"],
    specs: [
      { label: "Upper", value: "Full-grain leather" },
      { label: "Toe protection", value: "Composite toe cap" },
      { label: "Sole", value: "Rubber" },
      { label: "Closure", value: "Lace-up" },
      { label: "Ankle height", value: "Mid" },
    ],
    sizes: "UK 6 to 12",
    colours: ["Black / Yellow stitch"],
    industries: ["electrical", "manufacturing"],
    image: volt,
    gallery: [
      { src: volt, alt: "Volt Shield safety boot, side view" },
      { src: techToe, alt: "Close-up of toe stitching" },
    ],
    featured: false,
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const categoryTitle = (slug: string) => getCategory(slug)?.title ?? "Safety Footwear";
