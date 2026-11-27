import type { Metadata } from "next";
import { getSql } from "@/app/lib/db";
import { dateKey, formatDateKey, formatTime, todayKey } from "@/app/lib/time";
import AvailabilityForm from "../../_components/AvailabilityForm";
import DeleteBlockButton from "../../_components/DeleteBlockButton";

export const metadata: Metadata = { title: "Availability" };

interface BlockRow {
  id: number;
  starts_at: Date;
  ends_at: Date;
  slot_minutes: number;
  note: string | null;
  booked: number;
}

export default async function AvailabilityPage() {
  const sql = getSql();
  const blocks = await sql<BlockRow[]>`
    SELECT b.id, b.starts_at, b.ends_at, b.slot_minutes, b.note,
      (SELECT count(*)::int FROM appointments a
       WHERE a.status = 'scheduled' AND a.starts_at < b.ends_at AND a.ends_at > b.starts_at) AS booked
    FROM availability_blocks b
    WHERE b.ends_at > now()
    ORDER BY b.starts_at
    LIMIT 500`;

  const byDay = new Map<string, BlockRow[]>();
  for (const b of blocks) {
    const key = dateKey(b.starts_at);
    byDay.set(key, [...(byDay.get(key) ?? []), b]);
  }

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-bold mb-1">Availability</h1>
        <p className="text-slate-500 mb-5 text-sm">
          Set the times customers can book online. Each block is split into appointment slots.
          All times are Central.
        </p>
        <AvailabilityForm defaultDate={todayKey()} />
      </div>

      <div className="lg:col-span-3">
        <h2 className="text-lg font-bold mb-4">Upcoming open blocks</h2>
        {byDay.size === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
            No availability set. Customers won&apos;t see any times to book until you add some.
          </div>
        ) : (
          <div className="space-y-5">
            {[...byDay.entries()].map(([key, list]) => (
              <section key={key}>
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">
                  {formatDateKey(key)}
                </h3>
                <div className="space-y-2">
                  {list.map((b) => {
                    const total = Math.floor(
                      (b.ends_at.getTime() - b.starts_at.getTime()) / (b.slot_minutes * 60_000)
                    );
                    return (
                      <div
                        key={b.id}
                        className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="font-semibold">
                            {formatTime(b.starts_at)} – {formatTime(b.ends_at)}
                          </div>
                          <div className="text-sm text-slate-500">
                            {b.slot_minutes}-min slots · {b.booked} of {total} booked
                            {b.note ? ` · ${b.note}` : ""}
                          </div>
                        </div>
                        <DeleteBlockButton id={b.id} />
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
