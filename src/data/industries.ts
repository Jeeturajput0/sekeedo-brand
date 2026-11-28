import { images } from "@/data/images";
const chemical = images.industry.chemical;
const construction = images.industry.construction;
const electrical = images.industry.electrical;
const manufacturing = images.industry.manufacturing;
const mining = images.industry.mining;
const oilgas = images.industry.oilGas;
const pharma = images.industry.pharma;
const warehouse = images.industry.warehouse;
export type Industry = {
  slug: string;
  title: string;
  description: string;
  needs: string[];
  image: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description: "Footwear for production lines, machine shops and assembly floors.",
    needs: [
      "Toe protection around moving loads",
      "Grip on smooth plant floors",
      "Comfort over long standing shifts",
    ],
    image: manufacturing,
  },
  {
    slug: "construction",
    title: "Construction",
    description: "Sturdy boots for uneven ground, debris and changing site conditions.",
    needs: [
      "Ankle support on uneven ground",
      "Robust uppers that resist abrasion",
      "Deep tread for loose surfaces",
    ],
    image: construction,
  },
  {
    slug: "warehousing-logistics",
    title: "Warehousing & Logistics",
    description: "Lighter styles for teams who walk, lift and load all day.",
    needs: [
      "Lower weight for high step counts",
      "Toe protection around pallets",
      "Flexible, cushioned soles",
    ],
    image: warehouse,
  },
  {
    slug: "pharmaceuticals",
    title: "Pharmaceuticals",
    description: "Clean, easy-to-maintain footwear for controlled production areas.",
    needs: ["Smooth, wipe-clean uppers", "Grip on wet or polished floors", "All-day comfort"],
    image: pharma,
  },
  {
    slug: "oil-gas",
    title: "Oil & Gas",
    description: "Boots for gantries, yards and plant where oil and weather are routine.",
    needs: [
      "Oil-resistant outsoles",
      "Secure footing on steel grating",
      "Durable uppers for outdoor work",
    ],
    image: oilgas,
  },
  {
    slug: "mining",
    title: "Mining",
    description: "Heavy-duty boots for rock, mud and long hours on rough terrain.",
    needs: [
      "High-ankle coverage",
      "Aggressive tread patterns",
      "Tough construction for abrasive ground",
    ],
    image: mining,
  },
  {
    slug: "electrical",
    title: "Electrical",
    description: "Styles selected for panel rooms, maintenance and utility work.",
    needs: [
      "Non-metallic components where required",
      "Model-specific electrical ratings",
      "Stable, cushioned soles",
    ],
    image: electrical,
  },
  {
    slug: "chemical",
    title: "Chemical Industries",
    description: "Moulded and specialised footwear for wet and wash-down areas.",
    needs: [
      "Waterproof construction",
      "Easy cleaning between shifts",
      "Grip on wet process floors",
    ],
    image: chemical,
  },
];
