import { connectToDatabase } from "@/lib/db";
import { apiError, jsonData } from "@/lib/cms/http";
import { Banner, BlogPost, Category, Industry, Product, Testimonial } from "@/lib/cms/models";
import { legacyParagraphsToHtml, sanitizeHtml } from "@/lib/cms/sanitize-html";

export async function GET() {
  try {
    await connectToDatabase();
    const now = new Date();
    const [products, categories, industries, blogs, banners, testimonials] = await Promise.all([
      Product.find({ status: "published" }).select("slug image gallery").lean(),
      Category.find({ status: "published" }).select("slug image").lean(),
      Industry.find({ status: "published" }).select("slug image").lean(),
      BlogPost.find({ status: "published" })
        .select("slug image title category date excerpt readMinutes body")
        .lean(),
      Banner.find({
        status: "published",
        $and: [
          { $or: [{ startDate: null }, { startDate: { $lte: now } }] },
          { $or: [{ endDate: null }, { endDate: { $gte: now } }] },
        ],
      })
        .select("desktopImage mobileImage order")
        .sort({ order: 1, createdAt: -1 })
        .lean(),
      Testimonial.find({ status: "published" })
        .select("quote role company industry rating highlight verified image")
        .sort({ createdAt: -1 })
        .lean(),
    ]);
    const safeBlogs = (blogs as { [key: string]: unknown; body?: string | string[] }[]).map(
      (blog) => ({
        ...blog,
        body: sanitizeHtml(
          Array.isArray(blog.body) ? legacyParagraphsToHtml(blog.body) : String(blog.body ?? ""),
        ),
      }),
    );
    return jsonData({ products, categories, industries, blogs: safeBlogs, banners, testimonials });
  } catch {
    return apiError("Published website images are unavailable.", 503);
  }
}
