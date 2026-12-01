import { connectToDatabase } from "@/lib/db";
import {
  BlogPost,
  Banner,
  Category,
  Enquiry,
  Industry,
  Product,
  Testimonial,
  FAQ,
} from "@/lib/cms/models";
import { apiError, isApiError, jsonData, requireAdminApi } from "@/lib/cms/http";

export async function GET() {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  try {
    await connectToDatabase();
    const [
      products,
      categories,
      blogs,
      enquiries,
      newEnquiries,
      testimonials,
      banners,
      faqs,
      industries,
      pendingEnquiries,
      recentEnquiries,
      recentProducts,
      recentBlogs,
      statusCounts,
      monthlyCounts,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      BlogPost.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "New" }),
      Testimonial.countDocuments(),
      Banner.countDocuments({ status: "published" }),
      FAQ.countDocuments(),
      Industry.countDocuments(),
      Enquiry.countDocuments({ status: { $in: ["New", "In Progress"] } }),
      Enquiry.find()
        .select("name company email type status createdAt")
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
      Product.find()
        .select("name sku status updatedAt image")
        .sort({ updatedAt: -1 })
        .limit(5)
        .lean(),
      BlogPost.find()
        .select("title category status updatedAt image")
        .sort({ updatedAt: -1 })
        .limit(5)
        .lean(),
      Enquiry.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]),
      Enquiry.aggregate([
        { $match: { createdAt: { $gte: new Date(Date.now() - 180 * 24 * 60 * 60_000) } } },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
    ]);
    return jsonData({
      counts: {
        products,
        categories,
        blogs,
        enquiries,
        newEnquiries,
        testimonials,
        banners,
        faqs,
        industries,
        pendingEnquiries,
      },
      recentEnquiries,
      recentProducts,
      recentBlogs,
      enquiryStatuses: statusCounts.map((item: { _id: string; count: number }) => ({
        status: item._id,
        count: item.count,
      })),
      monthlyEnquiries: monthlyCounts.map((item: { _id: string; count: number }) => ({
        month: item._id,
        count: item.count,
      })),
    });
  } catch {
    return apiError("Dashboard data is unavailable. Check the database configuration.", 503);
  }
}
