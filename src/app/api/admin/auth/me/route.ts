import { requireAdminApi, isApiError, jsonData } from "@/lib/cms/http";

export async function GET() {
  const admin = await requireAdminApi();
  if (isApiError(admin)) return admin;
  return jsonData({ id: admin.id, email: admin.email, name: admin.name, role: admin.role });
}
