import type { Metadata } from "next";
import Link from "next/link";
import { getSql } from "@/app/lib/db";
import { getAvailableSlots } from "@/app/lib/booking";
import { addDays, dateKey, formatDateKey, todayKey, zonedToUtc } from "@/app/lib/time";
import AppointmentCard, { type AppointmentView } from "../_components/AppointmentCard";

export const metadata: Metadata = { title: "Appointments" };

interface Row {
  id: number;
  starts_at: Date;
  ends_at: Date;
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  notes: string | null;
  staff_notes: string | null;
  source: string;
  status: AppointmentView["status"];
  created_at: Date;
}

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const view = (await searchParams).view === "past" ? "past" : "upcoming";
  const sql = getSql();
  const today = todayKey();
  const startOfToday = zonedToUtc(today, "00:00");
  const startOfTomorrow = zonedToUtc(addDays(today, 1), "00:00");
  const weekOut = zonedToUtc(addDays(today, 7), "00:00");

  const [rows, [stats], openSlots] = await Promise.all([
    view === "upcoming"
      ? sql<Row[]>`
          SELECT * FROM appointments WHERE starts_at >= ${startOfToday}
          ORDER BY starts_at LIMIT 300`
      : sql<Row[]>`
          SELECT * FROM appointments WHERE starts_at < ${startOfToday}
          ORDER BY starts_at DESC LIMIT 300`,
    sql<{ today: number; week: number }[]>`
      SELECT
        count(*) FILTER (WHERE starts_at < ${startOfTomorrow})::int AS today,
        count(*)::int AS week
      FROM appointments
      WHERE status = 'scheduled' AND starts_at >= ${startOfToday} AND starts_at < ${weekOut}`,
    getAvailableSlots(new Date(), weekOut),
  ]);

  const grouped = new Map<string, AppointmentView[]>();
  for (const r of rows) {
    const key = dateKey(r.starts_at);
    const item: AppointmentView = {
      id: r.id,
      start: r.starts_at.toISOString(),
      end: r.ends_at.toISOString(),
      name: r.name,
      phone: r.phone,
      email: r.email,
      address: r.address,
      service: r.service,
      notes: r.notes,
      staffNotes: r.staff_notes,
      source: r.source,
      status: r.status,
      createdAt: r.created_at.toISOString(),
    };
    grouped.set(key, [...(grouped.get(key) ?? []), item]);
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <Stat label="Today" value={stats.today} />
        <Stat label="Next 7 days" value={stats.week} />
        <Stat label="Open slots (7 days)" value={openSlots.length} highlight={openSlots.length === 0} />
      </div>

      {openSlots.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl px-5 py-4">
          No open booking times in the next 7 days — customers can&apos;t book online until you{" "}
          <Link href="/admin/availability" className="font-bold underline">add availability</Link>.
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Appointments</h1>
          <div className="flex bg-white border border-slate-200 rounded-lg p-1 text-sm font-semibold">
            {(["upcoming", "past"] as const).map((v) => (
              <Link
                key={v}
                href={v === "upcoming" ? "/admin" : "/admin?view=past"}
                className={`px-3 py-1.5 rounded-md capitalize ${
                  view === v ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {v}
              </Link>
            ))}
          </div>
        </div>

        {grouped.size === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
            {view === "upcoming" ? "No upcoming appointments yet." : "No past appointments."}
          </div>
        ) : (
          <div className="space-y-8">
            {[...grouped.entries()].map(([key, list]) => (
              <section key={key}>
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-3">
                  {key === today ? "Today · " : ""}
                  {formatDateKey(key)}
                </h2>
                <div className="space-y-3">
                  {list.map((a) => (
                    <AppointmentCard key={a.id} appointment={a} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 sm:p-5 ${highlight ? "bg-amber-50 border-amber-200" : "bg-white border-slate-200"}`}>
      <div className="text-2xl sm:text-3xl font-bold">{value}</div>
      <div className="text-xs sm:text-sm text-slate-500 font-medium">{label}</div>
    </div>
  );
}
