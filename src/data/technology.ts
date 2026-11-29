import type { ExploreItem } from "@/components/site/ExploreGrid";
import { shoeFeatures } from "@/data/content";
import { images } from "@/data/images";

/**
 * Copy and demonstration content for the Technology & Safety page. Everything
 * marked SAMPLE is illustrative and must be replaced with verified SKEEDO data
 * before it is presented as fact. The page itself only handles layout.
 */

export const technologyContentIsSample = true;

export const technologyCopy = {
  hero: {
    eyebrow: "Technology & safety",
    title: "What goes into a SKEEDO safety shoe.",
    description:
      "Construction, materials and protective features explained plainly, with documentation listed model by model.",
  },
  features: {
    eyebrow: "Product technology",
    title: "Five areas we pay attention to.",
    description:
      "Good safety footwear is decided in the details: the stitch, the bond, the tread. These are the areas we focus on.",
  },
  layers: {
    eyebrow: "Construction layers",
    title: "Layer by layer, built for the job.",
    description:
      "A safety shoe is a stack of parts, each with its own purpose. Hover or tap through the layers to see what each one does.",
    note: "Illustrative construction artwork, not verified SKEEDO photography",
  },
  materials: {
    eyebrow: "Material details",
    title: "Materials across the range.",
    description:
      "Not every material appears on every model. Each product page lists what that model uses.",
  },
  hazards: {
    eyebrow: "Matching the hazard",
    title: "Start with the risk, then the feature.",
    description:
      "A work area tells you which protections matter. These pairings are a starting point for a conversation, not a substitute for a datasheet.",
    note: "Illustrative pairings — always confirm the specific model's documentation",
  },
  safety: {
    eyebrow: "Safety features",
    title: "Protection, explained by purpose.",
    description:
      "Different hazards call for different answers. Features are always confirmed against the exact model you plan to issue.",
  },
  profiles: {
    eyebrow: "Styles by work area",
    title: "Three ways the range is built.",
    description:
      "Ankle height and sole construction change with the ground underfoot and the length of the shift.",
  },
  documents: {
    eyebrow: "Certifications & documents",
    title: "Documents by model.",
    sampleNote: "Placeholders shown until verified documents are added",
  },
  explore: {
    eyebrow: "Keep exploring",
    title: "Take the next step.",
    description: "From construction details to a quotation for your team.",
  },
} as const;

export type TechIcon = "hammer" | "shield" | "waves" | "feather" | "layers";

export const techFeatureCards: { title: string; text: string; icon: TechIcon }[] = [
  {
    title: "Durable Construction",
    text: "Reinforced seams and bonded soles for daily industrial use.",
    icon: "hammer",
  },
  {
    title: "Protective Design",
    text: "Toe protection and coverage chosen for each model's purpose.",
    icon: "shield",
  },
  {
    title: "Sole Technology",
    text: "Tread patterns and compounds matched to the working surface.",
    icon: "waves",
  },
  {
    title: "Comfort Features",
    text: "Cushioned insoles and padded collars on selected styles.",
    icon: "feather",
  },
  {
    title: "Material Selection",
    text: "Leathers and moulded materials picked for the environment.",
    icon: "layers",
  },
];

/** Illustrative layer artwork keyed to the feature copy in data/content.ts. */
const layerImages: Record<string, string> = {
  toe: images.impact.toeCap,
  upper: images.impact.upper,
  comfort: images.impact.insole,
  sole: images.impact.midsole,
  grip: images.impact.outsole,
};

export const technologyLayers = shoeFeatures.map((feature, i) => ({
  ...feature,
  image: layerImages[feature.id] ?? images.exploded,
  order: String(i + 1).padStart(2, "0"),
}));

export const technologyMaterials = [
  {
    part: "Uppers",
    options: "Full-grain leather, buff leather, nubuck, suede, moulded PVC",
    note: "Chosen for abrasion, flexibility or waterproofing.",
  },
  {
    part: "Toe caps",
    options: "Steel, non-metallic composite",
    note: "Composite is used on selected models only.",
  },
  {
    part: "Midsoles and outsoles",
    options: "Dual-density PU, rubber, PVC",
    note: "Matched to surface, temperature and wear.",
  },
  {
    part: "Linings and insoles",
    options: "Textile linings, cushioned removable insoles",
    note: "Fitted on selected styles.",
  },
] as const;

export type HazardIcon = "package" | "waves" | "mountain" | "zap";

export const hazardGuides: {
  hazard: string;
  feature: string;
  text: string;
  icon: HazardIcon;
}[] = [
  {
    hazard: "Falling or rolling objects",
    feature: "Protective toe cap",
    text: "A rigid cap helps shield the forefoot from impact and compression.",
    icon: "package",
  },
  {
    hazard: "Wet or oily floors",
    feature: "Slip-resistant outsole",
    text: "Tread pattern and sole compound work together to improve grip.",
    icon: "waves",
  },
  {
    hazard: "Uneven or rough ground",
    feature: "High-ankle support",
    text: "Added coverage and deeper lugs for stability underfoot.",
    icon: "mountain",
  },
  {
    hazard: "Electrical work areas",
    feature: "Model-specific properties",
    text: "Only styles specified for the task should be issued.",
    icon: "zap",
  },
];

export const technologySafety = [
  {
    title: "Impact protection",
    text: "A toe cap helps shield the forefoot from falling and rolling objects.",
  },
  {
    title: "Slip resistance",
    text: "Tread design and sole compound work together to improve grip.",
  },
  {
    title: "Ankle support",
    text: "High-ankle models add coverage and stability on uneven ground.",
  },
  {
    title: "Special properties",
    text: "Some models are built for wet, oily or electrical work areas. These properties are always model-specific.",
  },
] as const;

export const technologyProfiles = [
  {
    title: "Low-ankle shoes",
    text: "Lighter styles for flat indoor floors and long walking shifts.",
    points: ["Easier movement through a shift", "Supervisors, logistics and assembly"],
    image: images.category.low,
    category: "low-ankle",
  },
  {
    title: "High-ankle boots",
    text: "Added coverage where the ground is uneven or debris is common.",
    points: ["Ankle support on rough surfaces", "Outdoor sites and heavier work"],
    image: images.category.high,
    category: "high-ankle",
  },
  {
    title: "Specialised styles",
    text: "Purpose-built options for wet, chemical and electrical work areas.",
    points: ["Chosen for a specific hazard", "Always confirm the model datasheet"],
    image: images.category.special,
    category: "specialized",
  },
] as const;

export const technologyExplore: ExploreItem[] = [
  {
    title: "Product range",
    text: "See the models that use these features.",
    to: "/products",
    image: images.category.shoes,
  },
  {
    title: "Industries",
    text: "Match footwear to your work area.",
    to: "/industries",
    image: images.industry.manufacturing,
  },
  {
    title: "Our story",
    text: "Why we focus on industrial safety footwear.",
    to: "/about",
    image: images.aboutWorker,
  },
  {
    title: "Talk to us",
    text: "Ask for datasheets and a bulk quote.",
    to: "/contact",
    image: images.cta,
  },
];
