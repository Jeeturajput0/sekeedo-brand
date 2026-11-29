import { faqs, type Faq } from "@/data/content";
import { images } from "@/data/images";

/**
 * Copy and demonstration content for the About page. Everything marked SAMPLE
 * below is illustrative and must be replaced with verified SKEEDO information
 * before it is presented as fact. Section headings live here too, so the page
 * itself only handles layout.
 */

export const aboutContentIsSample = true;

export const aboutCopy = {
  hero: {
    eyebrow: "About SKEEDO",
    title: "Built for people who build the world.",
    description:
      "An industrial safety footwear brand with its own product range, serving businesses that take workplace protection seriously.",
  },
  intro: {
    eyebrow: "Company introduction",
    title: "A brand with one focus: industrial safety footwear.",
    description:
      "SKEEDO designs and supplies safety shoes and boots under its own name. We work with factories, industrial organisations, bulk buyers, dealers and distributors.",
    body: "We are not a general footwear retailer and we do not sell to consumers online. Our catalogue, our quotations and our support are all organised around business buyers.",
    cta: "View Our Products",
  },
  story: {
    eyebrow: "Our story",
    title: "Started with a simple observation.",
    paragraphs: [
      "People in industry spend most of their working lives on their feet, often in footwear chosen on price alone. SKEEDO began with the view that safety footwear deserves the same care as any other piece of industrial equipment.",
      "That view still guides the range: styles are added because a role needs them, and each one is specified for the conditions it will meet.",
    ],
  },
  values: {
    eyebrow: "Brand values",
    title: "What we hold ourselves to.",
  },
  manufacturing: {
    eyebrow: "Manufacturing presentation",
    title: "How a pair comes together.",
    description:
      "Safety footwear passes through several stages before it is ready for the workplace.",
  },
  quality: {
    eyebrow: "Quality approach",
    title: "Four steps behind every style.",
  },
  purpose: {
    mission: {
      eyebrow: "Our mission",
      text: "To supply dependable safety footwear that helps businesses protect their people through every working day.",
    },
    vision: {
      eyebrow: "Our vision",
      text: "To be a trusted industrial safety footwear brand for buyers and distributors who value consistency and support.",
    },
  },
  journey: {
    eyebrow: "Our journey",
    title: "A path shaped by the work itself.",
    description:
      "The milestones below show the direction of the brand and the decisions that define it.",
    sampleNote: "Illustrative milestones — replace with the verified company timeline",
  },
  numbers: {
    eyebrow: "SKEEDO in numbers",
    title: "The scale behind the supply.",
    description: "A quick snapshot of the range and the relationships behind it.",
  },
  process: {
    eyebrow: "How we work",
    title: "A clear path from enquiry to supply.",
    description:
      "Business buyers need straight answers. This is how a conversation with SKEEDO usually moves forward.",
  },
  commitment: {
    eyebrow: "Our commitment",
    title: "Safety is not an extra. It is the point.",
  },
  explore: {
    eyebrow: "Keep exploring",
    title: "More ways to know SKEEDO.",
    description: "Follow the parts of our world that matter most to your business.",
  },
  faq: {
    eyebrow: "Good to know",
    title: "Questions buyers ask us.",
    description: "Short answers to the things buyers ask before a bulk enquiry.",
    link: "See all FAQs",
  },
} as const;

export type AboutIcon =
  "sparkles" | "package" | "building" | "handshake" | "clipboard" | "list" | "file" | "headset";

export type AboutJourneyMilestone = {
  stage: string;
  title: string;
  text: string;
  icon: AboutIcon;
};

/** SAMPLE: illustrative brand-history steps, not verified dates or events. */
export const aboutJourney: AboutJourneyMilestone[] = [
  {
    stage: "The idea",
    title: "A question on the shop floor",
    text: "What would safety footwear look like if the job came first, not the price tag?",
    icon: "sparkles",
  },
  {
    stage: "The first range",
    title: "Styles built around roles",
    text: "A small catalogue shaped by hazards, surfaces and the length of a shift.",
    icon: "package",
  },
  {
    stage: "The B2B focus",
    title: "Made for business buyers",
    text: "Catalogues, quotations and support organised around bulk requirements.",
    icon: "building",
  },
  {
    stage: "The growing network",
    title: "Partners across industries",
    text: "Working with dealers and distributors to reach more workplaces.",
    icon: "handshake",
  },
];

export type AboutProcessStep = {
  title: string;
  text: string;
  icon: AboutIcon;
};

export const aboutProcess: AboutProcessStep[] = [
  {
    title: "Tell us the role",
    text: "Share the work area, hazards, headcount and the size run you need.",
    icon: "clipboard",
  },
  {
    title: "We shortlist models",
    text: "We point to styles that fit the job and the conditions they will meet.",
    icon: "list",
  },
  {
    title: "Clear bulk quotation",
    text: "Specifications and commercial details are sent together for approval.",
    icon: "file",
  },
  {
    title: "Support after supply",
    text: "Help with sizing, replacement cycles and repeat orders.",
    icon: "headset",
  },
];

export const aboutPromises = [
  {
    title: "Protection first",
    text: "Safety is the reason the product exists, not a line on a brochure.",
  },
  {
    title: "Consistency you can plan for",
    text: "The same fit and finish across repeat orders.",
  },
  {
    title: "Straight answers",
    text: "Model-level specifications instead of broad claims.",
  },
] as const;

export type AboutExploreLink = {
  title: string;
  text: string;
  to: "/products" | "/technology" | "/industries" | "/contact";
  image: string;
};

export const aboutExplore: AboutExploreLink[] = [
  {
    title: "Product range",
    text: "Browse shoes, boots and specialised styles.",
    to: "/products",
    image: images.category.boots,
  },
  {
    title: "Technology",
    text: "See how each protective layer works.",
    to: "/technology",
    image: images.techToe,
  },
  {
    title: "Industries",
    text: "Find footwear matched to your work area.",
    to: "/industries",
    image: images.industry.manufacturing,
  },
  {
    title: "Talk to us",
    text: "Request a quote, catalogue or partnership.",
    to: "/contact",
    image: images.cta,
  },
];

/** Four representative questions, one from each FAQ category. */
export const aboutFaqs: Faq[] = (["Products", "Bulk Orders", "Distributors", "Support"] as const)
  .map((category) => faqs.find((f) => f.category === category))
  .filter((f): f is Faq => Boolean(f));
