import { cookies } from "next/headers";

import { adminCookieNames, clearAdminCookies, refreshAdminSession } from "@/lib/cms/auth";
import { apiError, jsonData, isSameOrigin } from "@/lib/cms/http";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const refreshToken = (await cookies()).get(adminCookieNames().refresh)?.value;
    if (!refreshToken || !(await refreshAdminSession(refreshToken))) {
      await clearAdminCookies();
      return apiError("Session expired. Sign in again.", 401);
    }
    return jsonData({ refreshed: true });
  } catch {
    return apiError("Session refresh is unavailable.", 503);
  }
}
