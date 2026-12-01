/**
 * Seed the SKEEDO admin CMS (MongoDB) from the project's existing mock data
 * in `src/data/*`. Idempotent: re-running upserts instead of duplicating.
 *
 *   npm run seed:data            # upsert everything
 *   npm run seed:data -- --reset # clear seeded collections first, then insert
 *
 * Connection: `MONGODB_URI` from the environment or `.env.local`.
 * `SEED_STATUS=draft|published` controls `status` (default `published`).
 *
 * Scope notes (honesty): this seeds ONLY the collections that have CMS models
 * (categories, products, faqs, blogs, industries, testimonials, settings).
 * - Admin accounts: use `npm run seed:admin` (separate).
 * - Enquiries: real user submissions, never seeded.
 * - Banners: no static data exists in `src/data`; nothing invented, not seeded.
 * - Static-only data (technology layers, certificates placeholders, stats,
 *   about copy, images, enquiryTypes, etc.) has no CMS model; not seeded.
 * - Source data is DEMONSTRATION/sample content and must not be presented as
 *   verified fact. `testimonials.verified` stays false; no invented
 *   certifications, numbers or contacts are added. Sample placeholders in
 *   `src/data/site.ts` are copied as-is.
 * - This does NOT wire the public site to MongoDB; public pages still read
 *   `src/data`. It only populates the admin CMS database.
 */
import { existsSync, readFileSync } from "node:fs";

import mongoose from "mongoose";

import { faqs, posts, testimonials } from "../src/data/content";
import { industries } from "../src/data/industries";
import { categories, products } from "../src/data/products";
import { site } from "../src/data/site";
import {
  BlogPost,
  Category,
  FAQ,
  Industry,
  Product,
  SiteSettings,
  Testimonial,
} from "../src/lib/cms/models";

const STATUS = process.env["SEED_STATUS"] === "draft" ? "draft" : "published";
const reset = process.argv.includes("--reset");

/** Minimal shape we need; `CmsModel` from the app already satisfies it. */
type SeedModel = {
  deleteMany: (filter?: unknown) => Promise<unknown>;
  findOneAndUpdate: (filter: unknown, update: unknown, options?: unknown) => Promise<unknown>;
  countDocuments: (filter?: unknown) => Promise<number>;
};

function readLocalEnv(path = ".env.local"): Record<string, string> {
  if (!existsSync(path)) return {};
  return Object.fromEntries(
    readFileSync(path, "utf8")
      .split(/\r?\n/)
      .flatMap((line) => {
        const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
        if (!match) return [];
        const key = match[1] ?? "";
        const value = (match[2] ?? "")
          .trim()
          .replace(
            /^(?:"(.*)"|'(.*)')$/,
            (_m, doubleQuoted: string, singleQuoted: string) => doubleQuoted ?? singleQuoted,
          );
        return [[key, value]];
      }),
  );
}

async function seedCollection(
  model: SeedModel,
  keyOf: (doc: Record<string, unknown>) => unknown,
  docs: Record<string, unknown>[],
) {
  for (const doc of docs) {
    await model.findOneAndUpdate(
      keyOf(doc),
      { $set: doc },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
  }
}

async function main() {
  const env = readLocalEnv();
  const MONGODB_URI = process.env["MONGODB_URI"] ?? env["MONGODB_URI"];
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it to .env.local or the environment.");
  }

  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });

  try {
    // ---- Build documents from EXISTING project data (no invented facts) ----

    const categoryDocs: Record<string, unknown>[] = categories.map((c) => ({
      name: c.title,
      slug: c.slug,
      description: c.description,
      image: c.image,
      seoTitle: "",
      seoDescription: "",
      status: STATUS,
    }));

    const productDocs: Record<string, unknown>[] = products.map((p) => ({
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      category: p.category,
      summary: p.summary,
      description: p.description,
      image: p.image,
      gallery: p.gallery,
      features: p.features,
      specs: p.specs,
      sizes: p.sizes,
      colours: p.colours,
      industries: p.industries,
      featured: p.featured,
      seoTitle: "",
      seoDescription: "",
      status: STATUS,
    }));

    const faqDocs: Record<string, unknown>[] = faqs.map((f, index) => ({
      question: f.q,
      answer: f.a,
      category: f.category,
      order: index,
      status: STATUS,
    }));

    const blogDocs: Record<string, unknown>[] = posts.map((p) => ({
      title: p.title,
      slug: p.slug,
      category: p.category,
      date: p.date,
      excerpt: p.excerpt,
      image: p.image,
      readMinutes: p.readMinutes,
      body: p.body,
      author: "SKEEDO Editorial",
      tags: [],
      seoTitle: "",
      seoDescription: "",
      status: STATUS,
    }));

    const industryDocs: Record<string, unknown>[] = industries.map((i) => ({
      title: i.title,
      slug: i.slug,
      description: i.description,
      needs: i.needs,
      image: i.image,
      seoTitle: "",
      seoDescription: "",
      status: STATUS,
    }));

    // Invented/sample testimonials stay `verified: false` (source already is);
    // "Verified B2B buyer" must only appear for genuinely confirmed reviews.
    const testimonialDocs: Record<string, unknown>[] = testimonials.map((t) => ({
      quote: t.quote,
      role: t.role,
      company: t.company,
      industry: t.industry,
      rating: t.rating,
      highlight: t.highlight,
      verified: t.verified === true,
      image: t.image,
      status: STATUS,
    }));

    const settingsDoc: Record<string, unknown> = {
      key: "site",
      name: site.name,
      slogan: site.slogan,
      tagline: site.tagline,
      description: site.description,
      heroTitle: "",
      heroSubtitle: "",
      contactEmail: site.contact.email,
      phone: site.contact.phone,
      address: site.contact.address,
      hours: site.contact.hours,
      whatsapp: site.contact.whatsapp.number,
      social: site.social.map((s) => ({ label: s.label, href: s.href })),
    };

    // ---- Seed ----

    if (reset) {
      await Promise.all(
        [Category, Product, FAQ, BlogPost, Industry, Testimonial].map((m) =>
          (m as unknown as SeedModel).deleteMany({}),
        ),
      );
    }

    await seedCollection(
      Category as unknown as SeedModel,
      (d) => ({ slug: d["slug"] }),
      categoryDocs,
    );
    await seedCollection(
      Product as unknown as SeedModel,
      (d) => ({ slug: d["slug"] }),
      productDocs,
    );
    await seedCollection(
      FAQ as unknown as SeedModel,
      (d) => ({ question: d["question"], category: d["category"] }),
      faqDocs,
    );
    await seedCollection(BlogPost as unknown as SeedModel, (d) => ({ slug: d["slug"] }), blogDocs);
    await seedCollection(
      Industry as unknown as SeedModel,
      (d) => ({ slug: d["slug"] }),
      industryDocs,
    );
    // Testimonial has no unique key in the schema; match on `quote`.
    await seedCollection(
      Testimonial as unknown as SeedModel,
      (d) => ({ quote: d["quote"] }),
      testimonialDocs,
    );
    await (SiteSettings as unknown as SeedModel).findOneAndUpdate(
      { key: "site" },
      { $set: settingsDoc },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    // ---- Report (counts only, no secrets) ----

    const counts = await Promise.all([
      (Category as unknown as SeedModel).countDocuments({}),
      (Product as unknown as SeedModel).countDocuments({}),
      (FAQ as unknown as SeedModel).countDocuments({}),
      (BlogPost as unknown as SeedModel).countDocuments({}),
      (Industry as unknown as SeedModel).countDocuments({}),
      (Testimonial as unknown as SeedModel).countDocuments({}),
      (SiteSettings as unknown as SeedModel).countDocuments({}),
    ]);

    const [
      categoryCount,
      productCount,
      faqCount,
      blogCount,
      industryCount,
      testimonialCount,
      settingsCount,
    ] = counts;

    console.log(`Seed ${reset ? "reset+insert" : "upsert"} complete (status=${STATUS}).`);
    console.log(`  categories:    seeded=${categoryDocs.length} total=${categoryCount}`);
    console.log(`  products:      seeded=${productDocs.length} total=${productCount}`);
    console.log(`  faqs:          seeded=${faqDocs.length} total=${faqCount}`);
    console.log(`  blogs:         seeded=${blogDocs.length} total=${blogCount}`);
    console.log(`  industries:    seeded=${industryDocs.length} total=${industryCount}`);
    console.log(
      `  testimonials:  seeded=${testimonialDocs.length} total=${testimonialCount} (sample, verified=false)`,
    );
    console.log(`  settings:      key=site total=${settingsCount}`);
    console.log(
      "Note: admins use `npm run seed:admin`; enquiries/banners not seeded; public site still reads src/data.",
    );
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
