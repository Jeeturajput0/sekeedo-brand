import { z } from "zod";

import { connectToDatabase } from "@/lib/db";
import { apiError, isApiError, isSameOrigin, jsonData, requireAdminApi } from "@/lib/cms/http";
import {
  Banner,
  BlogPost,
  Category,
  Industry,
  Product,
  SiteSettings,
  Testimonial,
} from "@/lib/cms/models";

const MAX_BYTES = 5 * 1024 * 1024;
const deleteSchema = z.object({
  fileId: z
    .string()
    .trim()
    .min(1)
    .max(128)
    .regex(/^[a-zA-Z0-9_-]+$/),
});

function imageKitPrivateKey() {
  const privateKey = process.env["IMAGEKIT_PRIVATE_KEY"];
  if (!privateKey) throw new Error("ImageKit is not configured.");
  return privateKey;
}

function imageKitAuthorization(privateKey: string) {
  return `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;
}

function sniffImage(buffer: Buffer) {
  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  )
    return "image/png";
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff)
    return "image/jpeg";
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  )
    return "image/webp";
  return null;
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function POST(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);

  try {
    const privateKey = imageKitPrivateKey();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return apiError("Choose an image to upload.", 400);
    if (file.size <= 0 || file.size > MAX_BYTES)
      return apiError("Images must be 5 MB or smaller.", 413);

    const buffer = Buffer.from(await file.arrayBuffer());
    const mime = sniffImage(buffer);
    if (!mime) return apiError("Only valid JPEG, PNG or WebP images are allowed.", 415);

    const payload = new FormData();
    const fileName = file.name.replace(/[\\/]/g, "_").slice(0, 120) || "image";
    payload.set("file", new Blob([buffer], { type: mime }), fileName);
    payload.set("fileName", fileName);
    payload.set("folder", "/skeedo");
    payload.set("useUniqueFileName", "true");

    const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: imageKitAuthorization(privateKey) },
      body: payload,
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok)
      return apiError("Image upload failed. Check the ImageKit key and try again.", 502);

    const result = (await response.json()) as {
      fileId?: string;
      url?: string;
      width?: number;
      height?: number;
    };
    if (!result.fileId || !result.url)
      return apiError("ImageKit returned an invalid upload response.", 502);

    return jsonData(
      { url: result.url, fileId: result.fileId, width: result.width, height: result.height },
      201,
    );
  } catch {
    return apiError("Image upload is unavailable. Check ImageKit configuration.", 503);
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);

  const input = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return apiError("A valid ImageKit file ID is required.", 422);

  try {
    const privateKey = imageKitPrivateKey();
    const authorization = imageKitAuthorization(privateKey);
    const fileId = encodeURIComponent(input.data.fileId);
    const detailsResponse = await fetch(`https://api.imagekit.io/v1/files/${fileId}/details`, {
      headers: { Authorization: authorization },
      signal: AbortSignal.timeout(15_000),
    });
    if (detailsResponse.status === 404) return apiError("ImageKit file was not found.", 404);
    if (!detailsResponse.ok) return apiError("Could not verify the ImageKit file.", 502);

    const details = (await detailsResponse.json()) as { url?: string };
    if (!details.url) return apiError("ImageKit returned invalid file details.", 502);

    await connectToDatabase();
    const imageUrl = new RegExp(escapeRegex(details.url));
    const references = await Promise.all([
      Product.exists({ $or: [{ image: imageUrl }, { "gallery.src": imageUrl }] }),
      Category.exists({ image: imageUrl }),
      BlogPost.exists({ image: imageUrl }),
      Industry.exists({ image: imageUrl }),
      Testimonial.exists({ image: imageUrl }),
      Banner.exists({ $or: [{ desktopImage: imageUrl }, { mobileImage: imageUrl }] }),
      SiteSettings.exists({ $or: [{ heroImage: imageUrl }, { mobileHeroImage: imageUrl }] }),
    ]);
    if (references.some(Boolean))
      return apiError("This image is still used by published or draft content.", 409);

    const response = await fetch(`https://api.imagekit.io/v1/files/${fileId}`, {
      method: "DELETE",
      headers: { Authorization: authorization },
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) return apiError("Image deletion failed. Try again later.", 502);
    return jsonData({ deleted: true });
  } catch {
    return apiError("Image deletion is unavailable. Check ImageKit configuration.", 503);
  }
}
