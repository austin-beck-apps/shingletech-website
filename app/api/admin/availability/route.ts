import { NextResponse, type NextRequest } from "next/server";
import { getSql } from "@/app/lib/db";
import { requireApiUser } from "@/app/lib/auth";
import { SLOT_LENGTH_OPTIONS } from "@/app/lib/booking-shared";
import { DATE_RE, TIME_RE, addDays, weekdayOf, zonedToUtc } from "@/app/lib/time";

export const dynamic = "force-dynamic";

const MAX_RANGE_DAYS = 120;

/**
 * Creates availability blocks for every matching day in a date range —
 * e.g. "Mon/Wed/Fri, 9 AM–1 PM, 60-minute slots, for the next 8 weeks".
 * Days that would overlap an existing block are skipped and reported.
 */
export async function POST(request: NextRequest) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const startDate = String(body.startDate ?? "");
  const endDate = String(body.endDate || body.startDate || "");
  const startTime = String(body.startTime ?? "");
  const endTime = String(body.endTime ?? "");
  const slotMinutes = Number(body.slotMinutes);
  const note = typeof body.note === "string" ? body.note.trim().slice(0, 200) || null : null;
  const weekdays = Array.isArray(body.weekdays)
    ? body.weekdays.map(Number).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    : [];

  if (!DATE_RE.test(startDate) || !DATE_RE.test(endDate)) {
    return NextResponse.json({ error: "Choose a valid date." }, { status: 400 });
  }
  if (endDate < startDate) {
    return NextResponse.json({ error: "End date must be on or after the start date." }, { status: 400 });
  }
  if (!TIME_RE.test(startTime) || !TIME_RE.test(endTime) || endTime <= startTime) {
    return NextResponse.json({ error: "End time must be after start time." }, { status: 400 });
  }
  if (!(SLOT_LENGTH_OPTIONS as readonly number[]).includes(slotMinutes)) {
    return NextResponse.json({ error: "Choose a valid appointment length." }, { status: 400 });
  }

  const dates: string[] = [];
  for (let d = startDate, i = 0; d <= endDate; d = addDays(d, 1), i++) {
    if (i >= MAX_RANGE_DAYS) {
      return NextResponse.json(
        { error: `Date range can be at most ${MAX_RANGE_DAYS} days.` },
        { status: 400 }
      );
    }
    // A single-day entry ignores the weekday filter.
    if (startDate === endDate || weekdays.length === 0 || weekdays.includes(weekdayOf(d))) {
      dates.push(d);
    }
  }
  if (dates.length === 0) {
    return NextResponse.json({ error: "No dates in that range match the selected days." }, { status: 400 });
  }

  const sql = getSql();
  const created: string[] = [];
  const skipped: string[] = [];

  await sql.begin(async (tx) => {
    for (const date of dates) {
      const startsAt = zonedToUtc(date, startTime);
      const endsAt = zonedToUtc(date, endTime);
      const overlap = await tx`
        SELECT 1 FROM availability_blocks
        WHERE starts_at < ${endsAt} AND ends_at > ${startsAt} LIMIT 1`;
      if (overlap.length > 0) {
        skipped.push(date);
        continue;
      }
      await tx`
        INSERT INTO availability_blocks (starts_at, ends_at, slot_minutes, note, created_by)
        VALUES (${startsAt}, ${endsAt}, ${slotMinutes}, ${note}, ${auth.user.id})`;
      created.push(date);
    }
  });

  return NextResponse.json({ created, skipped });
}
