import { z } from "zod";
import ImageKit from "imagekit";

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
  UploadedImage,
} from "@/lib/cms/models";

const MAX_BYTES = 5 * 1024 * 1024;
const uploadFolders = [
  "products",
  "product-gallery",
  "categories",
  "industries",
  "testimonials",
  "blogs",
  "banners",
] as const;
const uploadFolderSchema = z.enum(uploadFolders);
const deleteSchema = z.object({
  fileId: z
    .string()
    .trim()
    .min(1)
    .max(128)
    .regex(/^[a-zA-Z0-9_-]+$/),
});

function imageKitClient() {
  const publicKey = process.env["IMAGEKIT_PUBLIC_KEY"];
  const privateKey = process.env["IMAGEKIT_PRIVATE_KEY"];
  const urlEndpoint = process.env["IMAGEKIT_URL_ENDPOINT"];
  if (!publicKey) throw new Error("Missing IMAGEKIT_PUBLIC_KEY in the server environment.");
  if (!privateKey) throw new Error("Missing IMAGEKIT_PRIVATE_KEY in the server environment.");
  if (!urlEndpoint) throw new Error("Missing IMAGEKIT_URL_ENDPOINT in the server environment.");
  let endpoint: URL;
  try {
    endpoint = new URL(urlEndpoint);
  } catch {
    throw new Error("IMAGEKIT_URL_ENDPOINT must be a valid HTTPS URL.");
  }
  if (endpoint.protocol !== "https:") {
    throw new Error("IMAGEKIT_URL_ENDPOINT must use HTTPS.");
  }
  return new ImageKit({ publicKey, privateKey, urlEndpoint: endpoint.toString() });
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

function imageKitFailure(status: number, message?: string) {
  if (status === 400)
    return apiError(
      message || "ImageKit rejected the upload. Check the image and upload settings.",
      400,
    );
  if (status === 401)
    return apiError("ImageKit rejected the private key. Verify IMAGEKIT_PRIVATE_KEY.", 502);
  if (status === 403)
    return apiError(
      "ImageKit denied this upload. Check the private key permissions and account limits.",
      502,
    );
  if (status === 413) return apiError("ImageKit rejected the image because it is too large.", 413);
  if (status === 429)
    return apiError("ImageKit is rate limiting uploads. Wait a moment and try again.", 503);
  return apiError("ImageKit could not complete the upload. Try again shortly.", 502);
}

async function deleteImageKitFile(fileId: string, client: ImageKit) {
  await client.deleteFile(fileId);
}

function imageKitErrorDetails(error: unknown) {
  const value = (error ?? {}) as {
    message?: string;
    help?: string;
    status?: number;
    statusCode?: number;
    $ResponseMetadata?: { statusCode?: number };
    response?: { status?: number; data?: { message?: string; help?: string } };
  };
  return {
    status:
      value.status ??
      value.statusCode ??
      value.$ResponseMetadata?.statusCode ??
      value.response?.status,
    message:
      value.response?.data?.message ?? value.response?.data?.help ?? value.message ?? value.help,
  };
}

export async function POST(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);

  try {
    const imageKit = imageKitClient();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return apiError("Choose an image to upload.", 400);
    if (file.size <= 0) return apiError("The selected image file is empty.", 400);
    if (file.size > MAX_BYTES) return apiError("Images must be 5 MB or smaller.", 413);

    const buffer = Buffer.from(await file.arrayBuffer());
    const mime = sniffImage(buffer);
    if (!mime) return apiError("Only valid JPEG, PNG or WebP images are allowed.", 415);
    const extension = file.name.split(".").at(-1)?.toLowerCase();
    const validExtensions: Record<string, string[]> = {
      "image/jpeg": ["jpg", "jpeg"],
      "image/png": ["png"],
      "image/webp": ["webp"],
    };
    if (!extension || !validExtensions[mime]?.includes(extension))
      return apiError("The image extension does not match its file contents.", 415);
    const requestedFolder = uploadFolderSchema.safeParse(form.get("folder") ?? "products");
    if (!requestedFolder.success) return apiError("Choose a valid image upload folder.", 422);

    const fileName = file.name.replace(/[\\/]/g, "_").slice(0, 120) || "image";
    const folder = `/skeedo/${requestedFolder.data}`;
    const result = await imageKit.upload({
      file: buffer,
      fileName,
      folder,
      useUniqueFileName: true,
    });
    if (!result.fileId || !result.url)
      return apiError("ImageKit returned an invalid upload response.", 502);

    try {
      await connectToDatabase();
      await UploadedImage.create({
        fileId: result.fileId,
        url: result.url,
        fileName,
        folder,
        mimeType: mime,
        size: buffer.length,
        width: result.width,
        height: result.height,
        uploadedBy: admin.id,
      });
    } catch (error) {
      try {
        await deleteImageKitFile(result.fileId, imageKit);
      } catch (cleanupError) {
        console.error("Could not remove an upload after its database save failed.", {
          message: imageKitErrorDetails(cleanupError).message,
        });
      }
      console.error("Could not save ImageKit upload metadata in MongoDB.", error);
      return apiError(
        "ImageKit received the image, but MongoDB could not save its file details. Try again.",
        503,
      );
    }

    return jsonData(
      { url: result.url, fileId: result.fileId, width: result.width, height: result.height },
      201,
    );
  } catch (error) {
    const failure = imageKitErrorDetails(error);
    if (failure.status) {
      console.error("ImageKit upload rejected the request.", { status: failure.status });
      return imageKitFailure(failure.status, failure.status === 400 ? failure.message : undefined);
    }
    console.error("ImageKit upload could not be completed.", { message: failure.message });
    const configurationMessage =
      failure.message?.startsWith("Missing IMAGEKIT_") ||
      failure.message?.includes("IMAGEKIT_URL_ENDPOINT")
        ? failure.message
        : null;
    return apiError(
      configurationMessage ??
        "Could not connect to ImageKit. Check server network access and try again.",
      configurationMessage ? 503 : 502,
    );
  }
}

export async function DELETE(request: Request) {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);

  const input = deleteSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return apiError("A valid ImageKit file ID is required.", 422);

  try {
    const imageKit = imageKitClient();
    const details = await imageKit.getFileDetails(input.data.fileId);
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

    await imageKit.deleteFile(input.data.fileId);
    await UploadedImage.deleteOne({ fileId: input.data.fileId });
    return jsonData({ deleted: true });
  } catch (error) {
    const failure = imageKitErrorDetails(error);
    if (failure.status === 404) return apiError("ImageKit file was not found.", 404);
    console.error("Image deletion failed.", { status: failure.status, message: failure.message });
    return apiError(
      failure.message?.startsWith("Missing IMAGEKIT_")
        ? failure.message
        : "Image deletion is unavailable. Check ImageKit configuration and connectivity.",
      503,
    );
  }
}
