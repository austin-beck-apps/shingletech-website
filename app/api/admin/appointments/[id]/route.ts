import { NextResponse } from "next/server";
import { getSql } from "@/app/lib/db";
import { requireApiUser } from "@/app/lib/auth";
import { isAppointmentStatus } from "@/app/lib/booking-shared";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  let body: { status?: unknown; staffNotes?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const sql = getSql();

  if (body.status !== undefined) {
    if (!isAppointmentStatus(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    try {
      const rows = await sql`
        UPDATE appointments SET status = ${body.status}, updated_at = now()
        WHERE id = ${id} RETURNING id`;
      if (rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    } catch (err) {
      // Re-activating a cancelled appointment whose time has since been re-booked.
      if ((err as { code?: string }).code === "23505") {
        return NextResponse.json(
          { error: "That time slot has been booked by someone else since this was cancelled." },
          { status: 409 }
        );
      }
      throw err;
    }
  }

  if (body.staffNotes !== undefined) {
    const notes = typeof body.staffNotes === "string" ? body.staffNotes.trim().slice(0, 2000) : "";
    await sql`
      UPDATE appointments SET staff_notes = ${notes || null}, updated_at = now()
      WHERE id = ${id}`;
  }

  return NextResponse.json({ ok: true });
}
