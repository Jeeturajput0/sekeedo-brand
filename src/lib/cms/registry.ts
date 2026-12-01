import type { CmsResourceKey } from "@/data/admin";
import { cmsModels } from "@/lib/cms/models";
import { resourceSchemas, type ResourceKey } from "@/lib/cms/validation";

export const resourceSearchFields: Record<ResourceKey, string[]> = {
  products: ["name", "sku", "summary", "category"],
  categories: ["name", "slug", "description"],
  faqs: ["question", "answer", "category"],
  blogs: ["title", "excerpt", "category", "author"],
  industries: ["title", "description", "slug"],
  banners: ["title", "subtitle"],
  testimonials: ["quote", "company", "role", "industry"],
  settings: ["name", "contactEmail"],
};

const keys = Object.keys(resourceSchemas) as ResourceKey[];

export function isResourceKey(value: string): value is ResourceKey {
  return keys.includes(value as ResourceKey);
}

export function getCmsModel(resource: CmsResourceKey) {
  return cmsModels[resource as Exclude<CmsResourceKey, "enquiries">];
}

export function getResourceSchema(resource: ResourceKey) {
  return resourceSchemas[resource];
}
