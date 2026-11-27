import { NextResponse, type NextRequest } from "next/server";
import { isBookingEnabled } from "@/app/lib/db";
import { BOOKING_RULES, getAvailableSlots } from "@/app/lib/booking";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isBookingEnabled()) {
    return NextResponse.json({ error: "Online booking is not available" }, { status: 503 });
  }

  const requested = Number(request.nextUrl.searchParams.get("days") ?? 30);
  const days = Number.isFinite(requested)
    ? Math.min(Math.max(Math.trunc(requested), 1), BOOKING_RULES.maxDaysAhead)
    : 30;

  const from = new Date();
  const to = new Date(from.getTime() + days * 86_400_000);

  try {
    const slots = await getAvailableSlots(from, to);
    return NextResponse.json({ slots }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("Failed to load booking slots", err);
    return NextResponse.json({ error: "Could not load available times" }, { status: 500 });
  }
}
