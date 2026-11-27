import { NextResponse } from "next/server";
import { getSql } from "@/app/lib/db";
import {
  MIN_PASSWORD_LENGTH,
  hashPassword,
  requireApiUser,
  startSession,
  verifyPassword,
} from "@/app/lib/auth";

/** Change your own password. Signs out other devices; keeps this one signed in. */
export async function POST(request: Request) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  let body: { currentPassword?: unknown; newPassword?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const current = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const next = typeof body.newPassword === "string" ? body.newPassword : "";
  if (next.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `New password must be at least ${MIN_PASSWORD_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const sql = getSql();
  const [row] = await sql<{ password_hash: string }[]>`
    SELECT password_hash FROM admin_users WHERE id = ${auth.user.id}`;
  if (!row || !(await verifyPassword(current, row.password_hash))) {
    return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
  }

  const [updated] = await sql<{ id: number; session_version: number }[]>`
    UPDATE admin_users
    SET password_hash = ${await hashPassword(next)}, session_version = session_version + 1
    WHERE id = ${auth.user.id}
    RETURNING id, session_version`;
  await startSession(updated);
  return NextResponse.json({ ok: true });
}
