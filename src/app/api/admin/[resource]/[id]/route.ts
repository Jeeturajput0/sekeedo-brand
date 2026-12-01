import { revalidatePath } from "next/cache";
import type { Model } from "mongoose";

import { connectToDatabase } from "@/lib/db";
import { apiError, isApiError, isSameOrigin, jsonData, requireAdminApi } from "@/lib/cms/http";
import { Category, Enquiry, Product } from "@/lib/cms/models";
import { getCmsModel, getResourceSchema, isResourceKey } from "@/lib/cms/registry";
import { enquiryAdminUpdateSchema } from "@/lib/cms/validation";

type Context = { params: Promise<{ resource: string; id: string }> };

function parseError(error: unknown) {
  if (typeof error === "object" && error && "code" in error && error.code === 11000) {
    return apiError("A record with this slug or model code already exists.", 409);
  }
  return apiError("The request could not be completed.", 400);
}

export async function GET(_request: Request, { params }: Context) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  const { resource, id } = await params;
  try {
    await connectToDatabase();
    if (resource === "enquiries") {
      const record = await Enquiry.findById(id).select("+ipHash").lean();
      if (!record) return apiError("Enquiry not found.", 404);
      return jsonData({ ...record, ipHash: undefined });
    }
    if (!isResourceKey(resource)) return apiError("Unknown CMS resource.", 404);
    const model = getCmsModel(resource) as Model<any>;
    const record = await model.findById(id).lean();
    return record ? jsonData(record) : apiError("Record not found.", 404);
  } catch {
    return apiError("The requested record could not be loaded.", 503);
  }
}

async function update(request: Request, context: Context) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  const { resource, id } = await context.params;
  try {
    await connectToDatabase();
    if (resource === "enquiries") {
      const input = enquiryAdminUpdateSchema.safeParse(await request.json());
      if (!input.success) return apiError(input.error.issues[0]?.message ?? "Invalid enquiry update.", 422);
      const record = await Enquiry.findByIdAndUpdate(id, { $set: input.data }, { new: true, runValidators: true }).lean();
      return record ? jsonData(record) : apiError("Enquiry not found.", 404);
    }
    if (!isResourceKey(resource)) return apiError("Unknown CMS resource.", 404);
    const schema = getResourceSchema(resource);
    const input = schema.partial().safeParse(await request.json());
    if (!input.success) return apiError(input.error.issues[0]?.message ?? "Invalid data.", 422);
    const model = getCmsModel(resource) as Model<any>;
    const record = resource === "settings"
      ? await model.findOneAndUpdate({ key: "site" }, { $set: { ...input.data, key: "site" } }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }).lean()
      : await model.findByIdAndUpdate(id, { $set: input.data }, { new: true, runValidators: true }).lean();
    if (!record) return apiError("Record not found.", 404);
    revalidatePath("/", "layout");
    return jsonData(record);
  } catch (error) {
    return parseError(error);
  }
}

export async function PATCH(request: Request, context: Context) {
  return update(request, context);
}

export async function PUT(request: Request, context: Context) {
  return update(request, context);
}

export async function DELETE(request: Request, { params }: Context) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  const { resource, id } = await params;
  try {
    await connectToDatabase();
    if (resource === "enquiries") {
      const deleted = await Enquiry.findByIdAndDelete(id);
      return deleted ? jsonData({ deleted: true }) : apiError("Enquiry not found.", 404);
    }
    if (!isResourceKey(resource)) return apiError("Unknown CMS resource.", 404);
    if (resource === "settings") return apiError("Site settings cannot be deleted.", 405);
    if (resource === "categories") {
      const category = await Category.findById(id).lean();
      if (!category) return apiError("Category not found.", 404);
      const usage = await Product.countDocuments({ category: category.slug });
      if (usage) return apiError("Reassign products before deleting this category.", 409);
    }
    const model = getCmsModel(resource) as Model<any>;
    const deleted = await model.findByIdAndDelete(id);
    if (!deleted) return apiError("Record not found.", 404);
    revalidatePath("/", "layout");
    return jsonData({ deleted: true });
  } catch {
    return apiError("The record could not be deleted.", 503);
  }
}
