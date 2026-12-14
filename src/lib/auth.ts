import "server-only";

import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "loom_admin_session";
export const PENDING_COOKIE = "loom_admin_pending";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (value) return new TextEncoder().encode(value);
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be set in production.");
  }
  return new TextEncoder().encode("local-development-secret-change-before-deploy");
}

async function signToken(subject: string, purpose: "session" | "pending") {
  return new SignJWT({ role: "admin", purpose })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(subject)
    .setIssuedAt()
    .setExpirationTime(purpose === "session" ? `${SESSION_TTL_SECONDS}s` : "10m")
    .sign(secret());
}

export async function createAdminSession(adminId: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, await signToken(adminId, "session"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  cookieStore.delete(PENDING_COOKIE);
}

export async function createPendingAdminSession(adminId: string) {
  const cookieStore = await cookies();
  cookieStore.set(PENDING_COOKIE, await signToken(adminId, "pending"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 10 * 60,
  });
}

async function verifyToken(token: string | undefined, purpose: "session" | "pending") {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), {
      algorithms: ["HS256"],
    });
    if (payload.role !== "admin" || payload.purpose !== purpose || !payload.sub) {
      return null;
    }
    return payload.sub;
  } catch {
    return null;
  }
}

export async function getAdminSessionId() {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(SESSION_COOKIE)?.value, "session");
}

export async function getPendingAdminId() {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(PENDING_COOKIE)?.value, "pending");
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete(PENDING_COOKIE);
}
