import { z } from "zod";

import { createAdminSession } from "@/lib/cms/auth";
import { apiError, jsonData, isSameOrigin } from "@/lib/cms/http";

const loginSchema = z.object({ email: z.string().trim().email().max(160), password: z.string().min(1).max(128) });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return apiError("Invalid request origin.", 403);
  try {
    const body = loginSchema.safeParse(await request.json());
    if (!body.success) return apiError("Enter a valid email and password.", 400);
    const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const result = await createAdminSession(body.data.email, body.data.password, ip);
    if (!result.ok) {
      return apiError(result.limited ? "Too many sign-in attempts. Try again in 15 minutes." : "Email or password is incorrect.", result.limited ? 429 : 401);
    }
    return jsonData({ id: result.identity.id, email: result.identity.email, name: result.identity.name });
  } catch {
    return apiError("Sign-in is unavailable. Check the server configuration.", 503);
  }
}
