import { enquiryTypes } from "@/data/site";
import { connectToDatabase } from "@/lib/db";
import { Enquiry } from "@/lib/cms/models";
import { apiError, isApiError, jsonData, requireAdminApi } from "@/lib/cms/http";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").slice(0, 100);
}

export async function GET(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  try {
    await connectToDatabase();
    const url = new URL(request.url);
    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 20));
    const filter: Record<string, unknown> = {};
    const status = url.searchParams.get("status");
    const type = url.searchParams.get("type");
    const query = url.searchParams.get("q")?.trim();
    if (
      status &&
      ["New", "Contacted", "In Progress", "Qualified", "Converted", "Closed", "Rejected"].includes(
        status,
      )
    )
      filter["status"] = status;
    if (type && enquiryTypes.some((item) => item.value === type)) filter["type"] = type;
    if (query) {
      const expression = new RegExp(escapeRegex(query), "i");
      filter["$or"] = ["name", "company", "email", "phone", "subject", "product"].map((field) => ({
        [field]: expression,
      }));
    }
    const [records, total] = await Promise.all([
      Enquiry.find(filter)
        .select("-ipHash")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Enquiry.countDocuments(filter),
    ]);
    return jsonData({ records, page, limit, total, pages: Math.ceil(total / limit) });
  } catch {
    return apiError("Enquiries are unavailable. Check the database configuration.", 503);
  }
}
