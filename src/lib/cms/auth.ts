import "server-only";

import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

import { connectToDatabase } from "@/lib/db";
import { Admin, AdminSession, AuthAttempt } from "@/lib/cms/models";

const ACCESS_COOKIE = "skeedo_admin_access";
const REFRESH_COOKIE = "skeedo_admin_refresh";
const ACCESS_SECONDS = 15 * 60;
const REFRESH_SECONDS = 7 * 24 * 60 * 60;
const ISSUER = "skeedo-admin";
const AUDIENCE = "skeedo-admin-dashboard";
const encoder = new TextEncoder();

export type AdminIdentity = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "super-admin";
  sessionId: string;
};

function secret(name: "JWT_ACCESS_SECRET" | "JWT_REFRESH_SECRET") {
  const value = process.env[name];
  if (!value || value.length < 32)
    throw new Error(`${name} must be set to at least 32 characters.`);
  return encoder.encode(value);
}

function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
  };
}

async function signAccess(admin: AdminIdentity, sessionVersion: number) {
  return new SignJWT({ role: admin.role, sv: sessionVersion, sid: admin.sessionId, typ: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setSubject(admin.id)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_SECONDS}s`)
    .sign(secret("JWT_ACCESS_SECRET"));
}

async function signRefresh(
  adminId: string,
  sessionId: string,
  sessionVersion: number,
  jti: string,
) {
  return new SignJWT({ sid: sessionId, sv: sessionVersion, typ: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setSubject(adminId)
    .setJti(jti)
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_SECONDS}s`)
    .sign(secret("JWT_REFRESH_SECRET"));
}

export async function setAdminCookies(
  admin: AdminIdentity,
  sessionVersion: number,
  refreshJti: string,
) {
  const store = await cookies();
  store.set(ACCESS_COOKIE, await signAccess(admin, sessionVersion), cookieOptions(ACCESS_SECONDS));
  store.set(
    REFRESH_COOKIE,
    await signRefresh(admin.id, admin.sessionId, sessionVersion, refreshJti),
    cookieOptions(REFRESH_SECONDS),
  );
}

export async function clearAdminCookies() {
  const store = await cookies();
  store.set(ACCESS_COOKIE, "", { ...cookieOptions(0), maxAge: 0 });
  store.set(REFRESH_COOKIE, "", { ...cookieOptions(0), maxAge: 0 });
}

async function verifiedPayload(
  token: string,
  type: "access" | "refresh",
): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(
      token,
      secret(type === "access" ? "JWT_ACCESS_SECRET" : "JWT_REFRESH_SECRET"),
      {
        issuer: ISSUER,
        audience: AUDIENCE,
        algorithms: ["HS256"],
      },
    );
    if (
      payload["typ"] !== type ||
      typeof payload.sub !== "string" ||
      typeof payload["sid"] !== "string"
    )
      return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminIdentity() {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifiedPayload(token, "access");
  if (!payload || typeof payload["sv"] !== "number") return null;
  await connectToDatabase();
  const [admin, session] = await Promise.all([
    Admin.findById(payload.sub).select("email name role isActive sessionVersion").lean(),
    AdminSession.findOne({
      _id: payload["sid"],
      adminId: payload.sub,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    }).lean(),
  ]);
  if (!admin || !admin.isActive || admin.sessionVersion !== payload["sv"] || !session) return null;
  return {
    id: String(admin._id),
    email: admin.email,
    name: admin.name,
    role: admin.role,
    sessionId: String(session._id),
  } satisfies AdminIdentity;
}

export async function createAdminSession(email: string, password: string, ip: string) {
  await connectToDatabase();
  const normalizedEmail = email.trim().toLowerCase();
  const attemptKey = hash(`${ip}:${normalizedEmail}`);
  const attempt = await AuthAttempt.findOne({ key: attemptKey }).lean();
  if (attempt?.blockedUntil && attempt.blockedUntil.getTime() > Date.now()) {
    return { ok: false as const, limited: true as const };
  }

  const admin = await Admin.findOne({ email: normalizedEmail, isActive: true }).select(
    "+passwordHash email name role sessionVersion",
  );
  const { compare } = await import("bcryptjs");
  const valid = admin && (await compare(password, admin.passwordHash));
  if (!valid || !admin) {
    const count = (attempt?.count ?? 0) + 1;
    const blockedUntil = count >= 5 ? new Date(Date.now() + 15 * 60_000) : null;
    await AuthAttempt.findOneAndUpdate(
      { key: attemptKey },
      { $set: { count, windowEndsAt: new Date(Date.now() + 15 * 60_000), blockedUntil } },
      { upsert: true, setDefaultsOnInsert: true },
    );
    return { ok: false as const, limited: Boolean(blockedUntil) };
  }

  await AuthAttempt.deleteOne({ key: attemptKey });
  const session = await AdminSession.create({
    adminId: admin._id,
    refreshJtiHash: "pending",
    expiresAt: new Date(Date.now() + REFRESH_SECONDS * 1000),
  });
  const identity: AdminIdentity = {
    id: String(admin._id),
    email: admin.email,
    name: admin.name,
    role: admin.role,
    sessionId: String(session._id),
  };
  const refreshJti = randomUUID();
  session.refreshJtiHash = hash(refreshJti);
  await session.save();
  await setAdminCookies(identity, admin.sessionVersion, refreshJti);
  return { ok: true as const, identity };
}

export async function refreshAdminSession(token: string) {
  const payload = await verifiedPayload(token, "refresh");
  if (!payload || typeof payload["sv"] !== "number" || typeof payload.jti !== "string")
    return false;
  await connectToDatabase();
  const session = await AdminSession.findOne({
    _id: payload["sid"],
    adminId: payload.sub,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
    refreshJtiHash: hash(payload.jti),
  });
  const admin = await Admin.findById(payload.sub).select("email name role isActive sessionVersion");
  if (!session || !admin || !admin.isActive || admin.sessionVersion !== payload["sv"]) return false;
  const nextJti = randomUUID();
  const rotated = await AdminSession.updateOne(
    { _id: session._id, refreshJtiHash: hash(payload.jti), revokedAt: null },
    {
      $set: {
        refreshJtiHash: hash(nextJti),
        expiresAt: new Date(Date.now() + REFRESH_SECONDS * 1000),
      },
    },
  );
  if (rotated.modifiedCount !== 1) return false;
  await setAdminCookies(
    {
      id: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: admin.role,
      sessionId: String(session._id),
    },
    admin.sessionVersion,
    nextJti,
  );
  return true;
}

export async function revokeAdminSession() {
  const store = await cookies();
  const access = store.get(ACCESS_COOKIE)?.value;
  const refresh = store.get(REFRESH_COOKIE)?.value;
  const payload = access
    ? await verifiedPayload(access, "access")
    : refresh
      ? await verifiedPayload(refresh, "refresh")
      : null;
  if (payload?.["sid"]) {
    await connectToDatabase();
    await AdminSession.updateOne(
      { _id: payload["sid"], revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
  }
  await clearAdminCookies();
}

export function adminCookieNames() {
  return { access: ACCESS_COOKIE, refresh: REFRESH_COOKIE };
}
