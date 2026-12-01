import { revokeAdminSession } from "@/lib/cms/auth";
import { apiError, jsonData, isSameOrigin } from "@/lib/cms/http";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    await revokeAdminSession();
    return jsonData({ loggedOut: true });
  } catch {
    return apiError("Could not end the session.", 503);
  }
}
