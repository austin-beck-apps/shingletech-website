import "server-only";
import { getSql } from "./db";
import type { BookingSource, PublicSlot } from "./booking-shared";

export const BOOKING_RULES = {
  /** Customers can't grab a slot starting sooner than this. */
  minLeadMinutes: 120,
  /** How far ahead the public calendar looks. */
  maxDaysAhead: 60,
};

// Serializes bookings so two people can't claim the same slot at once.
const BOOKING_LOCK_KEY = 4_815_162_342;

interface BlockRow {
  starts_at: Date;
  ends_at: Date;
  slot_minutes: number;
}

interface BusyRow {
  starts_at: Date;
  ends_at: Date;
}

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number) {
  return aStart < bEnd && bStart < aEnd;
}

function bookingWindow() {
  const now = Date.now();
  return {
    earliest: now + BOOKING_RULES.minLeadMinutes * 60_000,
    latest: now + BOOKING_RULES.maxDaysAhead * 86_400_000,
  };
}

/** Open slots in [from, to): availability blocks carved into slots, minus booked ones. */
export async function getAvailableSlots(from: Date, to: Date): Promise<PublicSlot[]> {
  const sql = getSql();
  const [blocks, busy] = await Promise.all([
    sql<BlockRow[]>`
      SELECT starts_at, ends_at, slot_minutes FROM availability_blocks
      WHERE ends_at > ${from} AND starts_at < ${to}
      ORDER BY starts_at`,
    sql<BusyRow[]>`
      SELECT starts_at, ends_at FROM appointments
      WHERE status <> 'cancelled' AND ends_at > ${from} AND starts_at < ${to}`,
  ]);

  const { earliest, latest } = bookingWindow();
  const seen = new Set<number>();
  const slots: PublicSlot[] = [];

  for (const block of blocks) {
    const len = block.slot_minutes * 60_000;
    const blockEnd = block.ends_at.getTime();
    for (let t = block.starts_at.getTime(); t + len <= blockEnd; t += len) {
      if (t < earliest || t > latest || t < from.getTime() || t >= to.getTime()) continue;
      if (seen.has(t)) continue;
      if (busy.some((b) => overlaps(t, t + len, b.starts_at.getTime(), b.ends_at.getTime()))) continue;
      seen.add(t);
      slots.push({ start: new Date(t).toISOString(), end: new Date(t + len).toISOString() });
    }
  }

  return slots.sort((a, b) => a.start.localeCompare(b.start));
}

export interface NewAppointment {
  start: Date;
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  notes: string | null;
  source: BookingSource;
}

export type BookingResult =
  | { ok: true; id: number; start: Date; end: Date }
  | { ok: false; reason: "unavailable" };

/**
 * Re-validates the requested slot against live availability inside a locked
 * transaction, so the slot shown to the customer can't have been taken or
 * removed in the meantime.
 */
export async function createAppointment(input: NewAppointment): Promise<BookingResult> {
  const sql = getSql();
  const startMs = input.start.getTime();
  const { earliest, latest } = bookingWindow();
  if (startMs < earliest || startMs > latest) return { ok: false, reason: "unavailable" };

  try {
    return await sql.begin(async (tx) => {
      await tx`SELECT pg_advisory_xact_lock(${BOOKING_LOCK_KEY})`;

      const blocks = await tx<BlockRow[]>`
        SELECT starts_at, ends_at, slot_minutes FROM availability_blocks
        WHERE starts_at <= ${input.start} AND ends_at > ${input.start}`;

      const block = blocks.find((b) => {
        const len = b.slot_minutes * 60_000;
        const offset = startMs - b.starts_at.getTime();
        return offset % len === 0 && startMs + len <= b.ends_at.getTime();
      });
      if (!block) return { ok: false, reason: "unavailable" } as const;

      const end = new Date(startMs + block.slot_minutes * 60_000);
      const clash = await tx`
        SELECT 1 FROM appointments
        WHERE status <> 'cancelled' AND starts_at < ${end} AND ends_at > ${input.start}
        LIMIT 1`;
      if (clash.length > 0) return { ok: false, reason: "unavailable" } as const;

      const [row] = await tx<{ id: number }[]>`
        INSERT INTO appointments (starts_at, ends_at, name, phone, email, address, service, notes, source)
        VALUES (${input.start}, ${end}, ${input.name}, ${input.phone}, ${input.email},
                ${input.address}, ${input.service}, ${input.notes}, ${input.source})
        RETURNING id`;
      return { ok: true, id: row.id, start: input.start, end } as const;
    });
  } catch (err) {
    // Unique-index violation: someone else took the slot.
    if ((err as { code?: string }).code === "23505") return { ok: false, reason: "unavailable" };
    throw err;
  }
}
