import { connectToDatabase } from "@/lib/db";
import { Enquiry } from "@/lib/cms/models";
import { apiError, isApiError, requireAdminApi } from "@/lib/cms/http";

function csv(value: unknown) {
  const text = value instanceof Date ? value.toISOString() : String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export async function GET() {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  try {
    await connectToDatabase();
    const rows = await Enquiry.find().select("-ipHash").sort({ createdAt: -1 }).limit(5000).lean();
    const fields = [
      "createdAt",
      "status",
      "name",
      "company",
      "email",
      "phone",
      "country",
      "city",
      "type",
      "subject",
      "product",
      "quantity",
      "region",
      "source",
      "message",
      "notes",
    ] as const;
    type EnquiryExportRow = Partial<Record<(typeof fields)[number], unknown>>;
    const content = [
      fields.map(csv).join(","),
      ...(rows as unknown as EnquiryExportRow[]).map((row) =>
        fields.map((field) => csv(row[field])).join(","),
      ),
    ].join("\r\n");
    return new Response(`\uFEFF${content}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="skeedo-enquiries.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return apiError("Enquiries could not be exported.", 503);
  }
}
