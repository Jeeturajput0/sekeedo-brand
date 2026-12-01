import { createHash } from "node:crypto";

import { connectToDatabase } from "@/lib/db";
import { Enquiry } from "@/lib/cms/models";
import { apiError, isSameOrigin, jsonData } from "@/lib/cms/http";
import { enquiryInputSchema } from "@/lib/cms/validation";

function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const body = await request.json() as Record<string, unknown>;
    if (typeof body["website"] === "string" && body["website"].trim()) return jsonData({ recorded: true }, 201);
    const parsed = enquiryInputSchema.safeParse(body);
    if (!parsed.success) return apiError(parsed.error.issues[0]?.message ?? "Check the enquiry details.", 422);

    await connectToDatabase();
    const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const ipHash = hash(ip);
    const recentCount = await Enquiry.countDocuments({ ipHash, createdAt: { $gte: new Date(Date.now() - 10 * 60_000) } });
    if (recentCount >= 5) return apiError("Too many enquiries from this connection. Please try again later.", 429);

    const enquiry = await Enquiry.create({ ...parsed.data, ipHash, status: "New" });
    return jsonData({ recorded: true, id: String(enquiry._id), message: "Enquiry recorded. No email was sent." }, 201);
  } catch {
    return apiError("Enquiry storage is unavailable. Nothing was sent; please try again later.", 503);
  }
}
