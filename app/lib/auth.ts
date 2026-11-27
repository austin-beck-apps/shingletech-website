import "server-only";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { getSql } from "./db";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  signSession,
  verifySession,
} from "./session-token";

export type AdminRole = "owner" | "staff";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: AdminRole;
}

export const MIN_PASSWORD_LENGTH = 10;

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function startSession(user: { id: number; session_version: number }) {
  const token = await signSession({ uid: user.id, ver: user.session_version });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** The signed-in admin, or null. Checks the DB so removed users / changed passwords take effect immediately. */
export async function getCurrentUser(): Promise<AdminUser | null> {
  const claims = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!claims) return null;
  const sql = getSql();
  const [user] = await sql<AdminUser[]>`
    SELECT id, email, name, role FROM admin_users
    WHERE id = ${claims.uid} AND session_version = ${claims.ver}`;
  return user ?? null;
}

/** For admin pages: redirect to login when not signed in. */
export async function requirePageUser(): Promise<AdminUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

/**
 * For admin API routes. Returns the user, or a ready-made error response.
 * Also rejects cross-origin mutations as a CSRF guard on top of SameSite cookies.
 */
export async function requireApiUser(
  options: { role?: AdminRole } = {}
): Promise<{ user: AdminUser; error?: never } | { user?: never; error: NextResponse }> {
  const h = await headers();
  const origin = h.get("origin");
  if (origin && new URL(origin).host !== h.get("host")) {
    return { error: NextResponse.json({ error: "Cross-origin request rejected" }, { status: 403 }) };
  }
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "Not signed in" }, { status: 401 }) };
  if (options.role && user.role !== options.role) {
    return { error: NextResponse.json({ error: "Not allowed" }, { status: 403 }) };
  }
  return { user };
}
