import { z } from "zod";

import { plainTextFromHtml, sanitizeHtml } from "@/lib/cms/sanitize-html";

const text = (max = 2000) => z.string().trim().max(max);
const requiredText = (max = 2000) => text(max).min(1);
const lines = z.preprocess(
  (value) =>
    typeof value === "string"
      ? value
          .split(/[\n,]/)
          .map((item) => item.trim())
          .filter(Boolean)
      : value,
  z.array(z.string().trim().max(500)).max(100),
);
const jsonArray = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => {
    if (typeof value !== "string" || !value.trim()) return [];
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }, z.array(schema).max(100));
const imagePair = z.object({ src: requiredText(1000), alt: text(300).optional().default("") });
const specPair = z.object({ label: requiredText(120), value: requiredText(500) });
const status = z.enum(["draft", "published"]);

export const resourceSchemas = {
  products: z.object({
    name: requiredText(160),
    slug: requiredText(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    sku: requiredText(80),
    category: requiredText(100),
    summary: requiredText(400),
    description: requiredText(8000),
    image: requiredText(1000),
    gallery: jsonArray(imagePair),
    features: lines.default([]),
    specs: jsonArray(specPair),
    sizes: text(100),
    colours: lines,
    industries: lines.default([]),
    featured: z.coerce.boolean().default(false),
    seoTitle: text(180),
    seoDescription: text(320),
    status,
  }),
  categories: z.object({
    name: requiredText(120),
    slug: requiredText(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: text(2000),
    image: text(1000),
    seoTitle: text(180),
    seoDescription: text(320),
    status,
  }),
  faqs: z.object({
    question: requiredText(500),
    answer: requiredText(5000),
    category: requiredText(120),
    order: z.coerce.number().int().min(0).max(10000).default(0),
    status,
  }),
  blogs: z.object({
    title: requiredText(180),
    slug: requiredText(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    category: requiredText(120),
    date: text(40),
    excerpt: requiredText(500),
    image: text(1000),
    readMinutes: z.coerce.number().int().min(1).max(120).default(1),
    body: z
      .string()
      .max(50000)
      .transform(sanitizeHtml)
      .refine((html) => plainTextFromHtml(html).length > 0, "Article content is required."),
    author: text(120).default("SKEEDO Editorial"),
    tags: lines.default([]),
    seoTitle: text(180),
    seoDescription: text(320),
    status,
  }),
  industries: z.object({
    title: requiredText(120),
    slug: requiredText(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    description: requiredText(2000),
    image: text(1000),
    needs: lines,
    seoTitle: text(180),
    seoDescription: text(320),
    status,
  }),
  banners: z.object({
    title: requiredText(180),
    subtitle: text(500),
    desktopImage: requiredText(1000),
    mobileImage: text(1000),
    ctaText: text(80),
    ctaUrl: text(1000),
    order: z.coerce.number().int().min(0).max(10000),
    startDate: z
      .union([z.coerce.date(), z.literal("")])
      .optional()
      .transform((value) => value || null),
    endDate: z
      .union([z.coerce.date(), z.literal("")])
      .optional()
      .transform((value) => value || null),
    status,
  }),
  testimonials: z.object({
    quote: requiredText(2000),
    role: text(120),
    company: text(180),
    industry: text(120),
    rating: z.coerce.number().int().min(1).max(5),
    highlight: text(250).default(""),
    image: text(1000),
    verified: z.coerce.boolean().default(false),
    status,
  }),
  settings: z.object({
    name: text(100),
    slogan: text(240),
    tagline: text(240),
    description: text(1000),
    heroTitle: text(240),
    heroSubtitle: text(600),
    contactEmail: z.union([z.literal(""), z.string().email().max(160)]),
    phone: text(40),
    address: text(400),
    hours: text(120),
    whatsapp: text(40),
  }),
} as const;

export const enquiryInputSchema = z.object({
  name: requiredText(80).min(2),
  company: requiredText(120).min(2),
  email: z.string().trim().email().max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/),
  country: text(100).optional().default(""),
  city: text(100).optional().default(""),
  type: z.enum(["general", "bulk", "distributor", "catalogue"]),
  subject: text(160).optional().default(""),
  product: text(160).optional().default(""),
  quantity: text(40).optional().default(""),
  region: text(120).optional().default(""),
  message: requiredText(1000).min(10),
  source: z
    .enum(["contact", "product", "distributor", "cta", "other"])
    .optional()
    .default("contact"),
});

export const enquiryAdminUpdateSchema = z
  .object({
    status: z
      .enum(["New", "Contacted", "In Progress", "Qualified", "Converted", "Closed", "Rejected"])
      .optional(),
    notes: text(4000).optional(),
  })
  .refine(
    (data) => data.status !== undefined || data.notes !== undefined,
    "At least one field is required.",
  );

export type ResourceKey = keyof typeof resourceSchemas;
