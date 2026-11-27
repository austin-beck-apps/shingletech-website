import { NextResponse, type NextRequest } from "next/server";
import { getSql, isBookingEnabled } from "@/app/lib/db";
import { startSession, verifyPassword } from "@/app/lib/auth";
import { clientIp, rateLimit } from "@/app/lib/rate-limit";

export const dynamic = "force-dynamic";

// Compared against when the email doesn't exist, so response time doesn't reveal valid accounts.
const DUMMY_HASH = "$2b$12$8q0ArxcD3smzydmH9bqHwe/jYSqQnCWLzNV5slkNhRKMeKGFghPq.";

export async function POST(request: NextRequest) {
  if (!isBookingEnabled()) {
    return NextResponse.json({ error: "Admin panel is not configured" }, { status: 503 });
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  const ip = clientIp(request.headers);
  if (!rateLimit(`login:${ip}`, 10, 15 * 60_000) || !rateLimit(`login:${email}`, 10, 15 * 60_000)) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Try again in 15 minutes." },
      { status: 429 }
    );
  }

  const sql = getSql();
  const [user] = await sql<{ id: number; password_hash: string; session_version: number }[]>`
    SELECT id, password_hash, session_version FROM admin_users WHERE lower(email) = ${email}`;
  const valid = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !valid) {
    return NextResponse.json({ error: "Incorrect email or password" }, { status: 401 });
  }

  await startSession(user);
  return NextResponse.json({ ok: true });
}
