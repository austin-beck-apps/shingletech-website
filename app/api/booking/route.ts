import { NextResponse, type NextRequest } from "next/server";
import { isBookingEnabled } from "@/app/lib/db";
import { createAppointment } from "@/app/lib/booking";
import { BOOKING_SERVICES, normalizeSource } from "@/app/lib/booking-shared";
import { clientIp, rateLimit } from "@/app/lib/rate-limit";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  if (!isBookingEnabled()) {
    return NextResponse.json({ error: "Online booking is not available" }, { status: 503 });
  }

  if (!rateLimit(`book:${clientIp(request.headers)}`, 5, 60 * 60_000)) {
    return NextResponse.json(
      { error: "Too many booking attempts. Please call us instead." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (text(body.company, 200)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const start = new Date(text(body.start, 40));
  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const email = text(body.email, 200);
  const address = text(body.address, 300);
  const service = text(body.service, 80);
  const notes = text(body.notes, 2000) || null;

  const errors: string[] = [];
  if (Number.isNaN(start.getTime())) errors.push("Please choose an appointment time.");
  if (name.length < 2) errors.push("Please enter your name.");
  if (phone.replace(/\D/g, "").length < 10) errors.push("Please enter a valid phone number.");
  if (!EMAIL_RE.test(email)) errors.push("Please enter a valid email address.");
  if (address.length < 5) errors.push("Please enter the property address.");
  if (!(BOOKING_SERVICES as readonly string[]).includes(service)) errors.push("Please choose a service.");
  if (errors.length) {
    return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  }

  try {
    const result = await createAppointment({
      start,
      name,
      phone,
      email,
      address,
      service,
      notes,
      source: normalizeSource(body.source),
    });
    if (!result.ok) {
      return NextResponse.json(
        { error: "Sorry — that time was just taken. Please pick another time." },
        { status: 409 }
      );
    }
    return NextResponse.json({
      id: result.id,
      start: result.start.toISOString(),
      end: result.end.toISOString(),
    });
  } catch (err) {
    console.error("Failed to create appointment", err);
    return NextResponse.json(
      { error: "Something went wrong saving your appointment. Please call us." },
      { status: 500 }
    );
  }
}
