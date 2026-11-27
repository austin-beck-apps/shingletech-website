import { NextResponse } from "next/server";
import { getSql } from "@/app/lib/db";
import { MIN_PASSWORD_LENGTH, hashPassword, requireApiUser } from "@/app/lib/auth";

async function parseId(params: Promise<{ id: string }>) {
  const id = Number((await params).id);
  return Number.isInteger(id) ? id : null;
}

/** Owner resets another team member's password (signs them out everywhere). */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser({ role: "owner" });
  if (auth.error) return auth.error;
  const id = await parseId(params);
  if (id === null) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  let body: { password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const password = typeof body.password === "string" ? body.password : "";
  if (password.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const sql = getSql();
  const rows = await sql`
    UPDATE admin_users
    SET password_hash = ${await hashPassword(password)}, session_version = session_version + 1
    WHERE id = ${id} RETURNING id`;
  if (rows.length === 0) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser({ role: "owner" });
  if (auth.error) return auth.error;
  const id = await parseId(params);
  if (id === null) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  if (id === auth.user.id) {
    return NextResponse.json({ error: "You can't remove your own account." }, { status: 400 });
  }

  const sql = getSql();
  const rows = await sql`DELETE FROM admin_users WHERE id = ${id} RETURNING id`;
  if (rows.length === 0) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
