"use client";

export async function adminFetch(input: RequestInfo | URL, init?: RequestInit) {
  const first = await fetch(input, { ...init, cache: "no-store", credentials: "same-origin" });
  const target = typeof input === "string" ? input : input instanceof URL ? input.pathname : input.url;
  if (first.status !== 401 || target.includes("/api/admin/auth/refresh")) return first;
  const refreshed = await fetch("/api/admin/auth/refresh", { method: "POST", credentials: "same-origin" });
  if (!refreshed.ok) return first;
  return fetch(input, { ...init, cache: "no-store", credentials: "same-origin" });
}
