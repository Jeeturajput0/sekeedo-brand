import "server-only";

import { NextResponse } from "next/server";

import { getAdminIdentity, type AdminIdentity } from "@/lib/cms/auth";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function requireAdminApi(): Promise<AdminIdentity | NextResponse> {
  try {
    const admin = await getAdminIdentity();
    return admin ?? apiError("Authentication required.", 401);
  } catch {
    return apiError("Authentication service is unavailable.", 503);
  }
}

export function isApiError(value: AdminIdentity | NextResponse): value is NextResponse {
  return value instanceof NextResponse;
}

export function jsonData(data: unknown, status = 200) {
  return NextResponse.json({ data }, { status, headers: { "Cache-Control": "no-store" } });
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}
