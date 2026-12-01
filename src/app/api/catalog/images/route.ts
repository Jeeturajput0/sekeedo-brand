import { connectToDatabase } from "@/lib/db";
import { apiError, jsonData } from "@/lib/cms/http";
import { Product } from "@/lib/cms/models";

export async function GET() {
  try {
    await connectToDatabase();
    const images = await Product.find({ status: "published" }).select("slug image gallery").lean();
    return jsonData(images);
  } catch {
    return apiError("Published catalogue images are unavailable.", 503);
  }
}
