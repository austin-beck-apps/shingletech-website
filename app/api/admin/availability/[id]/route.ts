import { NextResponse } from "next/server";
import { getSql } from "@/app/lib/db";
import { requireApiUser } from "@/app/lib/auth";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireApiUser();
  if (auth.error) return auth.error;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const sql = getSql();
  const [block] = await sql<{ starts_at: Date; ends_at: Date }[]>`
    SELECT starts_at, ends_at FROM availability_blocks WHERE id = ${id}`;
  if (!block) return NextResponse.json({ error: "Block not found" }, { status: 404 });

  // Deleting a block never deletes customers' appointments; make staff deal with those first.
  const [{ count }] = await sql<{ count: number }[]>`
    SELECT count(*)::int AS count FROM appointments
    WHERE status = 'scheduled' AND starts_at < ${block.ends_at} AND ends_at > ${block.starts_at}`;
  if (count > 0) {
    return NextResponse.json(
      {
        error: `This block has ${count} scheduled appointment${count === 1 ? "" : "s"}. Cancel or reschedule ${count === 1 ? "it" : "them"} first.`,
      },
      { status: 409 }
    );
  }

  await sql`DELETE FROM availability_blocks WHERE id = ${id}`;
  return NextResponse.json({ ok: true });
}
