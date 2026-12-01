import mongoose, { Schema } from "mongoose";

const options = { timestamps: true, versionKey: false } as const;
const status = { type: String, enum: ["draft", "published"], default: "draft", index: true };
const strings = { type: [String], default: [] };
const imagePair = new Schema({ src: { type: String, required: true }, alt: { type: String, default: "" } }, { _id: false });

const adminSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["super-admin", "admin"], default: "super-admin" },
  isActive: { type: Boolean, default: true, index: true },
  sessionVersion: { type: Number, default: 0 },
}, options);

const sessionSchema = new Schema({
  adminId: { type: Schema.Types.ObjectId, ref: "Admin", required: true, index: true },
  refreshJtiHash: { type: String, required: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
  revokedAt: { type: Date, default: null },
}, options);

const authAttemptSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  windowEndsAt: { type: Date, required: true, index: { expires: 0 } },
  blockedUntil: { type: Date, default: null },
}, options);

const productSchema = new Schema({
  name: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, index: true },
  sku: { type: String, required: true, unique: true, trim: true }, category: { type: String, required: true, index: true },
  summary: { type: String, required: true }, description: { type: String, required: true }, image: { type: String, required: true },
  gallery: { type: [imagePair], default: [] }, features: strings,
  specs: { type: [{ label: String, value: String }], default: [] }, sizes: { type: String, default: "" },
  colours: strings, industries: strings, featured: { type: Boolean, default: false, index: true },
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, status,
}, options);
productSchema.index({ name: "text", sku: "text", summary: "text" });

const categorySchema = new Schema({
  name: { type: String, required: true }, slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, default: "" }, image: { type: String, default: "" },
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, status,
}, options);

const faqSchema = new Schema({
  question: { type: String, required: true }, answer: { type: String, required: true },
  category: { type: String, required: true, index: true }, order: { type: Number, default: 0 }, status,
}, options);

const blogSchema = new Schema({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true, index: true },
  category: { type: String, required: true }, date: { type: String, default: "" }, excerpt: { type: String, required: true },
  image: { type: String, default: "" }, readMinutes: { type: Number, default: 1 }, body: { type: String, default: "" },
  author: { type: String, default: "SKEEDO Editorial" }, tags: strings,
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, status,
}, options);

const industrySchema = new Schema({
  title: { type: String, required: true }, slug: { type: String, required: true, unique: true, index: true },
  description: { type: String, required: true }, needs: strings, image: { type: String, default: "" },
  seoTitle: { type: String, default: "" }, seoDescription: { type: String, default: "" }, status,
}, options);

const enquirySchema = new Schema({
  name: { type: String, required: true, trim: true }, company: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true }, phone: { type: String, required: true },
  country: { type: String, default: "" }, city: { type: String, default: "" }, type: { type: String, required: true, index: true },
  subject: { type: String, default: "" }, product: { type: String, default: "" }, quantity: { type: String, default: "" },
  region: { type: String, default: "" }, message: { type: String, required: true }, source: { type: String, default: "contact" },
  status: { type: String, enum: ["New", "Contacted", "In Progress", "Qualified", "Converted", "Closed", "Rejected"], default: "New", index: true },
  notes: { type: String, default: "" }, ipHash: { type: String, default: "", select: false },
}, options);
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ name: "text", company: "text", email: "text", subject: "text", message: "text" });

const bannerSchema = new Schema({
  title: { type: String, required: true }, subtitle: { type: String, default: "" },
  desktopImage: { type: String, required: true }, mobileImage: { type: String, default: "" },
  ctaText: { type: String, default: "" }, ctaUrl: { type: String, default: "" }, order: { type: Number, default: 0 },
  startDate: { type: Date, default: null }, endDate: { type: Date, default: null },
  status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
}, options);

const testimonialSchema = new Schema({
  quote: { type: String, required: true }, role: { type: String, default: "" }, company: { type: String, default: "" },
  industry: { type: String, default: "" }, rating: { type: Number, min: 1, max: 5, default: 5 },
  highlight: { type: String, default: "" }, verified: { type: Boolean, default: false },
  image: { type: String, default: "" }, status,
}, options);

const settingsSchema = new Schema({
  key: { type: String, default: "site", unique: true }, name: { type: String, default: "SKEEDO" }, slogan: { type: String, default: "" },
  tagline: { type: String, default: "" }, description: { type: String, default: "" }, heroTitle: { type: String, default: "" },
  heroSubtitle: { type: String, default: "" }, contactEmail: { type: String, default: "" }, phone: { type: String, default: "" },
  address: { type: String, default: "" }, hours: { type: String, default: "" }, whatsapp: { type: String, default: "" },
  social: { type: [{ label: String, href: String }], default: [] },
}, options);

const uploadedImageSchema = new Schema({
  fileId: { type: String, required: true, unique: true },
  url: { type: String, required: true },
  fileName: { type: String, required: true },
  folder: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  width: { type: Number, default: null },
  height: { type: Number, default: null },
  uploadedBy: { type: Schema.Types.ObjectId, ref: "Admin", required: true, index: true },
}, options);

/** Loosely typed handle so CMS routes can build filters/chains without fighting mongoose's overloads. */
type CmsModel = {
  find: (...args: any[]) => any;
  findOne: (...args: any[]) => any;
  findById: (...args: any[]) => any;
  findOneAndUpdate: (...args: any[]) => any;
  findByIdAndUpdate: (...args: any[]) => any;
  findByIdAndDelete: (...args: any[]) => any;
  updateOne: (...args: any[]) => any;
  deleteOne: (...args: any[]) => any;
  countDocuments: (...args: any[]) => any;
  create: (...args: any[]) => any;
  exists: (...args: any[]) => any;
  aggregate: (...args: any[]) => any;
};

function model(name: string, schema: Schema): CmsModel {
  const existingModel = mongoose.models[name];
  if (
    name === "BlogPost" &&
    existingModel &&
    existingModel.schema.path("body")?.instance !== "String"
  ) {
    mongoose.deleteModel(name);
  }
  return (mongoose.models[name] ?? mongoose.model(name, schema)) as unknown as CmsModel;
}

export const Admin = model("Admin", adminSchema);
export const AdminSession = model("AdminSession", sessionSchema);
export const AuthAttempt = model("AuthAttempt", authAttemptSchema);
export const Product = model("Product", productSchema);
export const Category = model("Category", categorySchema);
export const FAQ = model("FAQ", faqSchema);
export const BlogPost = model("BlogPost", blogSchema);
export const Industry = model("Industry", industrySchema);
export const Enquiry = model("Enquiry", enquirySchema);
export const Banner = model("Banner", bannerSchema);
export const Testimonial = model("Testimonial", testimonialSchema);
export const SiteSettings = model("SiteSettings", settingsSchema);
export const UploadedImage = model("UploadedImage", uploadedImageSchema);

export const cmsModels = {
  products: Product,
  categories: Category,
  faqs: FAQ,
  blogs: BlogPost,
  industries: Industry,
  banners: Banner,
  testimonials: Testimonial,
  settings: SiteSettings,
} as const;
