import { createHash } from "node:crypto";
import { z } from "zod";

import { connectToDatabase } from "@/lib/db";
import { apiError, isApiError, isSameOrigin, jsonData, requireAdminApi } from "@/lib/cms/http";
import { Banner, BlogPost, Category, Industry, Product, SiteSettings, Testimonial } from "@/lib/cms/models";

const MAX_BYTES = 5 * 1024 * 1024;
const deleteSchema = z.object({ publicId: z.string().trim().min(1).max(240).regex(/^[a-zA-Z0-9/_-]+$/) });

function cloudinaryConfig() {
  const cloudName = process.env["CLOUDINARY_CLOUD_NAME"];
  const apiKey = process.env["CLOUDINARY_API_KEY"];
  const apiSecret = process.env["CLOUDINARY_API_SECRET"];
  if (!cloudName || !apiKey || !apiSecret) throw new Error("Cloudinary is not configured.");
  return { cloudName, apiKey, apiSecret };
}

function signature(params: Record<string, string>, apiSecret: string) {
  const canonical = Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join("&");
  return createHash("sha1").update(`${canonical}${apiSecret}`).digest("hex");
}

function sniffImage(buffer: Buffer) {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "image/png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "image/jpeg";
  if (buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function POST(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const config = cloudinaryConfig();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return apiError("Choose an image to upload.", 400);
    if (file.size <= 0 || file.size > MAX_BYTES) return apiError("Images must be 5 MB or smaller.", 413);
    const buffer = Buffer.from(await file.arrayBuffer());
    const mime = sniffImage(buffer);
    if (!mime) return apiError("Only valid JPEG, PNG or WebP images are allowed.", 415);

    const timestamp = Math.floor(Date.now() / 1000).toString();
    const params = { folder: "skeedo", timestamp };
    const payload = new FormData();
    payload.set("file", new Blob([buffer], { type: mime }), file.name.slice(0, 120));
    payload.set("api_key", config.apiKey);
    payload.set("timestamp", timestamp);
    payload.set("folder", params.folder);
    payload.set("signature", signature(params, config.apiSecret));
    const response = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`, { method: "POST", body: payload });
    if (!response.ok) return apiError("Image upload failed. Try again later.", 502);
    const result = await response.json() as { secure_url?: string; public_id?: string; width?: number; height?: number };
    if (!result.secure_url || !result.public_id) return apiError("Image service returned an invalid response.", 502);
    return jsonData({ url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height }, 201);
  } catch {
    return apiError("Image upload is unavailable. Check Cloudinary configuration.", 503);
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  const input = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return apiError("A valid image ID is required.", 422);
  try {
    const config = cloudinaryConfig();
    await connectToDatabase();
    const escaped = input.data.publicId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = new RegExp(escaped);
    const references = await Promise.all([
      Product.exists({ $or: [{ image: match }, { "gallery.src": match }] }),
      Category.exists({ image: match }),
      BlogPost.exists({ image: match }),
      Industry.exists({ image: match }),
      Testimonial.exists({ image: match }),
      Banner.exists({ $or: [{ desktopImage: match }, { mobileImage: match }] }),
      SiteSettings.exists({ $or: [{ heroImage: match }, { mobileHeroImage: match }] }),
    ]);
    if (references.some(Boolean)) return apiError("This image is still used by published or draft content.", 409);

    const timestamp = Math.floor(Date.now() / 1000).toString();
    const params = { invalidate: "true", public_id: input.data.publicId, timestamp };
    const payload = new FormData();
    payload.set("api_key", config.apiKey);
    payload.set("timestamp", timestamp);
    payload.set("public_id", input.data.publicId);
    payload.set("invalidate", "true");
    payload.set("signature", signature(params, config.apiSecret));
    const response = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/destroy`, { method: "POST", body: payload });
    if (!response.ok) return apiError("Image deletion failed.", 502);
    const result = await response.json() as { result?: string };
    return result.result === "ok" ? jsonData({ deleted: true }) : apiError("Image was not deleted.", 502);
  } catch {
    return apiError("Image deletion is unavailable. Check Cloudinary configuration.", 503);
  }
}
