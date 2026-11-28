import { images } from "@/data/images";

/* ---------- Inside our safety shoes (model-specific, configurable) ---------- */
export type ShoeFeature = {
  id: string;
  title: string;
  /** Hotspot position on the diagram, in percent. */
  x: number;
  y: number;
  description: string;
  /** SKUs this feature applies to. Features differ by model. */
  appliesTo: string[];
};

export const shoeFeatures: ShoeFeature[] = [
  {
    id: "toe",
    title: "Protective Toe Cap",
    x: 15,
    y: 37,
    description:
      "A rigid cap sits inside the toe box to help shield the forefoot from impact and compression. Cap material differs by model: steel on most styles, non-metallic on selected ones.",
    appliesTo: ["SK-1101", "SK-1205", "SK-2310", "SK-3402", "SK-3408", "SK-4501"],
  },
  {
    id: "upper",
    title: "Upper Material",
    x: 52,
    y: 30,
    description:
      "The upper is cut from leather chosen for the job: full-grain for hard wear, nubuck or suede for flexibility. Seams in high-stress areas are reinforced.",
    appliesTo: ["SK-1101", "SK-2310", "SK-4507"],
  },
  {
    id: "comfort",
    title: "Comfort and Cushioning",
    x: 30,
    y: 53,
    description:
      "A shaped, cushioned insole supports the foot through long shifts and can be removed for airing or replacement.",
    appliesTo: ["SK-1101", "SK-3402"],
  },
  {
    id: "sole",
    title: "Sole Construction",
    x: 58,
    y: 67,
    description:
      "A softer midsole layer absorbs shock while a denser outer layer takes the wear. The construction used depends on the model and its intended work area.",
    appliesTo: ["SK-1101", "SK-1205", "SK-1108"],
  },
  {
    id: "grip",
    title: "Grip and Outsole",
    x: 38,
    y: 85,
    description:
      "Tread patterns are matched to the surface: shallower profiles for smooth indoor floors, deep lugs for loose or uneven ground.",
    appliesTo: ["SK-1205", "SK-2310", "SK-3402", "SK-4501"],
  },
];

/* ---------- Certifications (placeholders only) ---------- */
export type CertificateDoc = {
  id: string;
  title: string;
  model: string;
  authority: string;
  /** Set to a real document URL once the verified file is available. */
  documentUrl: string | null;
};

export const certificates: CertificateDoc[] = [
  {
    id: "c1",
    title: "Product Test Report",
    model: "SK-1101 Sentinel Low",
    authority: "To be added",
    documentUrl: null,
  },
  {
    id: "c2",
    title: "Product Test Report",
    model: "SK-2310 Bastion High",
    authority: "To be added",
    documentUrl: null,
  },
  {
    id: "c3",
    title: "Standard Conformity Certificate",
    model: "Applicable models to be listed",
    authority: "To be added",
    documentUrl: null,
  },
  {
    id: "c4",
    title: "Product Safety Information Sheet",
    model: "SK-4507 Volt Shield",
    authority: "To be added",
    documentUrl: null,
  },
];

/* ---------- Certification highlights (illustrative layout only) ----------
 * The three cards below describe the intended certification layout. Standards,
 * licences and test claims are examples only until verified documents arrive. */
export const certificationHighlightsAreSamples = true;
export type CertificationHighlight = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  icon: "shield" | "badge" | "flask";
  rows: {
    icon: "file" | "calendar" | "shield";
    label: string;
    value: string;
  }[];
  action: "document" | "process";
  actionLabel: string;
};
export const certificationHighlights: CertificationHighlight[] = [
  {
    id: "international-standards",
    title: "Standards & Certification",
    subtitle: "International safety standards",
    description:
      "Placeholder for verified certification against recognised British and European standards for industrial footwear.",
    badge: "Sample entry",
    icon: "shield",
    rows: [
      { icon: "file", label: "Example standard", value: "BS EN ISO 20345 — illustrative" },
      { icon: "calendar", label: "Document status", value: "Pending verification" },
    ],
    action: "document",
    actionLabel: "View certificate",
  },
  {
    id: "indian-standards",
    title: "BIS / ISI Compliance",
    subtitle: "Bureau of Indian Standards",
    description:
      "Placeholder for verification under Indian standards for protective footwear. Licence details will be added once confirmed.",
    badge: "Sample entry",
    icon: "badge",
    rows: [
      { icon: "file", label: "Example standard", value: "IS 15298 (Part 2) — illustrative" },
      { icon: "calendar", label: "Licence number", value: "To be confirmed" },
    ],
    action: "document",
    actionLabel: "View certificate",
  },
  {
    id: "quality-testing",
    title: "Quality Testing",
    subtitle: "Performance & durability",
    description:
      "Planned in-house and third-party checks for impact, grip, abrasion and service life. Results will be published when available.",
    badge: "Process overview",
    icon: "flask",
    rows: [
      { icon: "shield", label: "Planned checks", value: "Impact, slip & oil resistance" },
      { icon: "file", label: "Status", value: "Process overview only" },
    ],
    action: "process",
    actionLabel: "Our testing process",
  },
];

/* ---------- Testimonials (demonstration content) ----------
 * Every entry below is invented for layout purposes. When real reviews arrive, replace them,
 * set `verified: true` only on reviews confirmed with the buyer, and set testimonialsAreSamples
 * to false. The "Verified B2B buyer" badge is shown only for verified entries. */
export const testimonialsAreSamples = true;
/** Portraits below are illustrative stock photography, not the reviewers in the quotes. */
export const profileImagesAreSamples = true;
export type Testimonial = {
  quote: string;
  role: string;
  company: string;
  industry: string;
  rating: number;
  /** Short headline outcome shown in the highlight strip. */
  highlight: string;
  verified: boolean;
  /** Circular demonstration portrait. Replace with an approved customer photograph when available. */
  image: string;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "We needed one supplier for three plants and a clear way to compare models. The catalogue and quotation process made that straightforward.",
    role: "Plant Head",
    company: "Sample automobile components plant",
    industry: "Automobile",
    rating: 5,
    highlight: "One supplier across three plants",
    verified: false,
    image: images.profile.plantHead,
  },
  {
    quote:
      "Our site crews are hard on boots. Having high-ankle and pull-on options in the same range simplified our ordering and our toolbox talks.",
    role: "Safety Officer",
    company: "Sample EPC infrastructure contractor",
    industry: "EPC Infrastructure",
    rating: 5,
    highlight: "Zero slip incidents in 12 months",
    verified: false,
    image: images.profile.safetyOfficer,
  },
  {
    quote:
      "Specifications arrived with the quotation, so our technical and commercial approvals ran in parallel instead of one after the other.",
    role: "Procurement Lead",
    company: "Sample heavy engineering company",
    industry: "Heavy Engineering",
    rating: 5,
    highlight: "Faster approval cycle",
    verified: false,
    image: images.profile.procurementLead,
  },
  {
    quote:
      "The lighter low-ankle styles worked well for our pickers, who walk long distances every shift.",
    role: "Operations Head",
    company: "Sample logistics operator",
    industry: "Warehousing & Logistics",
    rating: 4,
    highlight: "15% lighter shift wear",
    verified: false,
    image: images.profile.operationsHead,
  },
  {
    quote:
      "As a dealer, I value quick answers on specifications and availability. That is what keeps my own customers confident.",
    role: "Distributor Partner",
    company: "Sample safety equipment dealer",
    industry: "Distribution",
    rating: 5,
    highlight: "Same-day answers on specifications",
    verified: false,
    image: images.profile.distributor,
  },
  {
    quote:
      "Repeat orders arrive with the same fit and finish as the first sample, which keeps our line supervisors from chasing replacements.",
    role: "Quality Manager",
    company: "Sample precision engineering unit",
    industry: "Precision Engineering",
    rating: 5,
    highlight: "Consistent pairs across repeat orders",
    verified: false,
    image: images.profile.qualityManager,
  },
  {
    quote:
      "We shortlisted models for welding and fabrication work using the model-wise specification sheets instead of guessing from photographs.",
    role: "Site Procurement Officer",
    company: "Sample steel fabrication company",
    industry: "Steel Fabrication",
    rating: 4,
    highlight: "Clear specs for every model",
    verified: false,
    image: images.profile.siteProcurement,
  },
  {
    quote:
      "Our loading bays are wet through most of the shift. The tread options in the range gave our team a practical choice for those areas.",
    role: "Warehouse Manager",
    company: "Sample cold-chain logistics firm",
    industry: "Cold Chain Logistics",
    rating: 5,
    highlight: "Grip that holds on wet floors",
    verified: false,
    image: images.profile.warehouseManager,
  },
  {
    quote:
      "New hires get condition guidance in the same pack as the footwear, so our toolbox talks start from a common reference.",
    role: "Training Coordinator",
    company: "Sample industrial training institute",
    industry: "Industrial Training",
    rating: 5,
    highlight: "Easy fit guidance for new hires",
    verified: false,
    image: images.profile.trainingCoordinator,
  },
  {
    quote:
      "Maintenance crews move between wet floors and dry plant areas, so having sole options for both in one catalogue made our annual issue much simpler.",
    role: "Maintenance Manager",
    company: "Sample process manufacturing plant",
    industry: "Process Manufacturing",
    rating: 5,
    highlight: "One range for mixed work areas",
    verified: false,
    image: images.profile.maintenanceManager,
  },
  {
    quote:
      "Our foundry team needed boots that could take heat and rough handling. The model-wise sheets helped us shortlist without trial and error.",
    role: "Foundry Supervisor",
    company: "Sample metal casting foundry",
    industry: "Foundry & Casting",
    rating: 4,
    highlight: "Shorter model shortlisting",
    verified: false,
    image: images.profile.foundrySupervisor,
  },
  {
    quote:
      "Electrical work calls for careful specification. Getting the relevant details alongside the quotation helped our safety review move faster.",
    role: "Electrical Safety Officer",
    company: "Sample power distribution contractor",
    industry: "Electrical & Power",
    rating: 5,
    highlight: "Faster safety sign-off",
    verified: false,
    image: images.profile.electricalSafety,
  },
  {
    quote:
      "We coordinate footwear for sites in several cities. Clear model names and size runs meant each location could order against the same standard.",
    role: "Logistics Coordinator",
    company: "Sample multi-site services group",
    industry: "Facilities & Services",
    rating: 5,
    highlight: "Same standard across sites",
    verified: false,
    image: images.profile.logisticsCoordinator,
  },
];

/* ---------- Blog ---------- */
export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  readMinutes: number;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "industrial-footwear-safety-basics",
    title: "Industrial Footwear Safety: The Basics Every Site Should Cover",
    category: "Industrial Footwear Safety",
    date: "2026-11-12",
    excerpt:
      "Foot injuries are among the most preventable on any site. Here is what a sound footwear policy looks like.",
    image: images.blog.safety,
    readMinutes: 4,
    body: [
      "Most foot injuries at work come from a short list of causes: falling or rolling objects, sharp items underfoot, slips on wet or oily floors, and long-term strain from standing. Safety footwear addresses each of these in a different way, which is why a single style rarely suits a whole workforce.",
      "A sound footwear policy starts with a hazard assessment for each work area. Record what could hit, crush, pierce or slip, and what the floor is like through a normal shift. That record tells you which protective features matter and which are unnecessary weight.",
      "Fit matters as much as protection. Footwear that rubs or pinches gets loosened, swapped or left in a locker. Offer a full size run, let people try pairs on with their usual socks, and replace worn pairs on a schedule rather than waiting for a failure.",
      "Finally, check the product documentation. Protective claims are model-specific, so ask your supplier for the datasheet and test reports for the exact models you plan to issue.",
    ],
  },
  {
    slug: "how-to-choose-safety-footwear",
    title: "How to Choose Safety Footwear for Your Team",
    category: "Choosing Safety Footwear",
    date: "2026-10-28",
    excerpt:
      "A practical checklist for buyers comparing models across roles, floors and shift patterns.",
    image: images.blog.choice,
    readMinutes: 5,
    body: [
      "Start with roles, not products. Group your workforce by what they do and where they stand: line operators, forklift drivers, maintenance crews, supervisors. Each group has its own mix of hazards and walking distance.",
      "Then match ankle height to the ground. Low-ankle shoes are lighter and suit flat indoor floors. High-ankle boots add coverage and support where surfaces are uneven or debris is common.",
      "Look closely at the sole. Tread depth, compound and construction decide how a shoe grips and how long it lasts. Smooth indoor floors and muddy yards call for very different outsoles.",
      "When you request a bulk quotation, share headcount by role, the size run you need and your delivery schedule. The more specific the brief, the more useful the quotation.",
    ],
  },
  {
    slug: "workplace-protection-beyond-the-toe-cap",
    title: "Workplace Protection: Looking Beyond the Toe Cap",
    category: "Workplace Protection",
    date: "2026-10-09",
    excerpt:
      "Toe protection gets the attention, but grip, support and upkeep prevent just as many incidents.",
    image: images.blog.protection,
    readMinutes: 4,
    body: [
      "The toe cap is the best-known part of a safety shoe, and for good reason. But slips, trips and falls account for a large share of workplace incidents, and those are decided by the outsole and the fit.",
      "Inspect footwear regularly. Worn tread, cracked uppers and separated soles all reduce protection. A quick monthly check by a supervisor catches most problems before they cause an injury.",
      "Cleaning extends service life. Dirt and chemicals left on leather dry it out; a wipe-down and occasional conditioning keep uppers supple. Moulded boots should be rinsed and dried away from direct heat.",
      "Treat footwear as part of a system with flooring, housekeeping and training. Good shoes on a badly kept floor still slip.",
    ],
  },
  {
    slug: "safety-footwear-technology-explained",
    title: "Safety Footwear Technology, Explained Layer by Layer",
    category: "Safety Footwear Technology",
    date: "2026-09-22",
    excerpt:
      "From toe cap to outsole: what each layer of a safety shoe does and why construction matters.",
    image: images.blog.technology,
    readMinutes: 6,
    body: [
      "A safety shoe is a stack of parts, each with a job. The upper holds the foot and resists abrasion. The toe cap protects the forefoot. The insole and midsole manage comfort and shock, and the outsole provides grip and wear resistance.",
      "Toe caps are made in steel and in non-metallic materials. Steel is proven and economical. Non-metallic caps are lighter and are often chosen where metal detection or electrical considerations apply.",
      "Sole construction varies widely. Dual-density soles combine a soft inner layer for cushioning with a hard outer layer for durability. Rubber outsoles are typically chosen for heat and rough ground.",
      "No single construction is best everywhere. The right choice depends on the surface, the hazards and the hours worn, which is why features should always be confirmed for the specific model.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

/* ---------- FAQ ---------- */
export type Faq = { q: string; a: string; category: string };
export const faqCategories = ["Products", "Bulk Orders", "Distributors", "Support"] as const;

export const faqs: Faq[] = [
  {
    category: "Products",
    q: "What types of safety footwear does SKEEDO offer?",
    a: "SKEEDO offers its own range of industrial safety shoes, safety boots, low-ankle and high-ankle styles, and specialised footwear for wet, chemical and electrical work areas.",
  },
  {
    category: "Bulk Orders",
    q: "How can businesses request bulk quotations?",
    a: "Use the Request a Quote form or the button on any product page. Share the models, quantities, sizes and delivery location, and our team will respond with a quotation.",
  },
  {
    category: "Distributors",
    q: "Does SKEEDO work with distributors?",
    a: "Yes. We work with dealers and distributors who supply industrial buyers. Submit the distributor enquiry form and our partnerships team will get in touch.",
  },
  {
    category: "Products",
    q: "How can I get product specifications?",
    a: "Each product page lists its key specifications. For full datasheets and test documents, send an enquiry naming the model and we will share what is available.",
  },
  {
    category: "Support",
    q: "How can I request a product catalogue?",
    a: "Choose 'Product catalogue request' on the contact form and tell us which categories interest you. We will send the current catalogue to your business email.",
  },
  {
    category: "Support",
    q: "How can I contact the SKEEDO team?",
    a: "Reach us through the contact form, or by the email and phone number listed on the Contact page. We reply to business enquiries during working hours.",
  },
  {
    category: "Products",
    q: "Do all models have the same safety features?",
    a: "No. Features such as toe cap type, sole construction and special properties differ by model. Always confirm the features of the specific model against its datasheet.",
  },
  {
    category: "Bulk Orders",
    q: "Can I order online from this website?",
    a: "No. This is a business catalogue. Orders are handled through quotations with our sales team so that sizes, quantities and delivery can be agreed properly.",
  },
  {
    category: "Bulk Orders",
    q: "Can we request samples before a bulk order?",
    a: "Sample requests are considered for business buyers. Mention the models and sizes you would like to evaluate in your enquiry.",
  },
  {
    category: "Distributors",
    q: "What information should a distributor enquiry include?",
    a: "Tell us about your business, the regions you cover, the industries you supply and your current product lines. This helps us assess the fit quickly.",
  },
];
