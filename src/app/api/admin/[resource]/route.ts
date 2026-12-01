import { revalidatePath } from "next/cache";
import type { Model } from "mongoose";

import { connectToDatabase } from "@/lib/db";
import { apiError, isApiError, isSameOrigin, jsonData, requireAdminApi } from "@/lib/cms/http";
import { getCmsModel, getResourceSchema, isResourceKey, resourceSearchFields } from "@/lib/cms/registry";

type Context = { params: Promise<{ resource: string }> };

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").slice(0, 100);
}

function parseError(error: unknown) {
  if (typeof error === "object" && error && "code" in error && error.code === 11000) {
    return apiError("A record with this slug or model code already exists.", 409);
  }
  return apiError("The request could not be completed.", 400);
}

export async function GET(request: Request, { params }: Context) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  const { resource } = await params;
  if (!isResourceKey(resource)) return apiError("Unknown CMS resource.", 404);
  try {
    await connectToDatabase();
    const model = getCmsModel(resource) as Model<any>;
    const url = new URL(request.url);
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 20));
    const query: Record<string, unknown> = {};
    const search = url.searchParams.get("q")?.trim();
    const recordStatus = url.searchParams.get("status");
    if (resource === "settings") query["key"] = "site";
    if (recordStatus && ["draft", "published"].includes(recordStatus)) query["status"] = recordStatus;
    if (search) {
      const expression = new RegExp(escapeRegex(search), "i");
      query["$or"] = resourceSearchFields[resource].map((field) => ({ [field]: expression }));
    }
    const [records, total] = resource === "settings"
      ? await Promise.all([model.find(query).lean(), model.countDocuments(query)])
      : await Promise.all([model.find(query).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(), model.countDocuments(query)]);
    return jsonData({ records, page, limit, total, pages: Math.ceil(total / limit) });
  } catch {
    return apiError("CMS data is unavailable. Check the database configuration.", 503);
  }
}

export async function POST(request: Request, { params }: Context) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  const { resource } = await params;
  if (!isResourceKey(resource)) return apiError("Unknown CMS resource.", 404);
  try {
    const input = getResourceSchema(resource).safeParse(await request.json());
    if (!input.success) return apiError(input.error.issues[0]?.message ?? "Invalid data.", 422);
    await connectToDatabase();
    const model = getCmsModel(resource) as Model<any>;
    const record = resource === "settings"
      ? await model.findOneAndUpdate({ key: "site" }, { $set: { ...input.data, key: "site" } }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }).lean()
      : await model.create(input.data);
    revalidatePath("/", "layout");
    return jsonData(record, 201);
  } catch (error) {
    return parseError(error);
  }
}
