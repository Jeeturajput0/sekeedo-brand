import { BlogPost } from "@/lib/cms/models";
import { connectToDatabase } from "@/lib/db";
import { legacyParagraphsToHtml, sanitizeHtml } from "@/lib/cms/sanitize-html";

export async function getPublishedBlog(slug: string) {
  await connectToDatabase();
  const record = await BlogPost.findOne({ slug, status: "published" })
    .select("slug title category date excerpt image readMinutes body")
    .lean();
  if (!record) return null;
  return {
    ...record,
    body: sanitizeHtml(
      Array.isArray(record.body) ? legacyParagraphsToHtml(record.body) : String(record.body ?? ""),
    ),
  };
}
