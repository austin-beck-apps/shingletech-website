import { NextResponse } from "next/server";
import { getSql } from "@/app/lib/db";
import { MIN_PASSWORD_LENGTH, hashPassword, requireApiUser } from "@/app/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const auth = await requireApiUser({ role: "owner" });
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 200) : "";
  const role = body.role === "owner" ? "owner" : "staff";
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 2) return NextResponse.json({ error: "Enter a name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  if (password.length < MIN_PASSWORD_LENGTH) {
    return NextResponse.json(
      { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const sql = getSql();
  try {
    await sql`
      INSERT INTO admin_users (email, name, password_hash, role)
      VALUES (${email}, ${name}, ${await hashPassword(password)}, ${role})`;
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      return NextResponse.json({ error: "A user with that email already exists." }, { status: 409 });
    }
    throw err;
  }
  return NextResponse.json({ ok: true });
}
