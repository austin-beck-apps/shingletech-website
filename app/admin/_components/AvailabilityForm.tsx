"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SLOT_LENGTH_OPTIONS } from "@/app/lib/booking-shared";
import { addDays, formatDateKey } from "@/app/lib/time";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const inputClass =
  "w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white";

export default function AvailabilityForm({ defaultDate }: { defaultDate: string }) {
  const router = useRouter();
  const [repeat, setRepeat] = useState(false);
  const [form, setForm] = useState({
    startDate: defaultDate,
    endDate: defaultDate,
    startTime: "09:00",
    endTime: "12:00",
    slotMinutes: 60,
    note: "",
  });
  const [weekdays, setWeekdays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [field]: field === "slotMinutes" ? Number(e.target.value) : e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          endDate: repeat ? form.endDate : form.startDate,
          weekdays: repeat ? weekdays : [],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ kind: "error", text: data.error || "Could not save availability" });
        return;
      }
      const created: string[] = data.created;
      const skipped: string[] = data.skipped;
      let text = `Added ${created.length} block${created.length === 1 ? "" : "s"}.`;
      if (skipped.length) {
        text += ` Skipped ${skipped.length} day${skipped.length === 1 ? "" : "s"} that already had overlapping times: ${skipped
          .map((d) => formatDateKey(d, "short"))
          .join("; ")}.`;
      }
      setMessage({ kind: created.length ? "ok" : "error", text });
      router.refresh();
    } catch {
      setMessage({ kind: "error", text: "Could not save availability" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
      <div className="flex bg-slate-100 rounded-lg p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setRepeat(false)}
          className={`flex-1 py-1.5 rounded-md ${!repeat ? "bg-white shadow-sm" : "text-slate-500"}`}
        >
          Single day
        </button>
        <button
          type="button"
          onClick={() => {
            setRepeat(true);
            if (form.endDate <= form.startDate) setForm({ ...form, endDate: addDays(form.startDate, 27) });
          }}
          className={`flex-1 py-1.5 rounded-md ${repeat ? "bg-white shadow-sm" : "text-slate-500"}`}
        >
          Repeat weekly
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={repeat ? "" : "col-span-2"}>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="startDate">
            {repeat ? "From" : "Date"}
          </label>
          <input id="startDate" type="date" required value={form.startDate} min={defaultDate} onChange={set("startDate")} className={inputClass} />
        </div>
        {repeat && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="endDate">Until</label>
            <input id="endDate" type="date" required value={form.endDate} min={form.startDate} onChange={set("endDate")} className={inputClass} />
          </div>
        )}
      </div>

      {repeat && (
        <fieldset>
          <legend className="block text-sm font-medium text-slate-700 mb-1.5">On these days</legend>
          <div className="flex gap-1.5">
            {WEEKDAYS.map((label, i) => {
              const on = weekdays.includes(i);
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setWeekdays(on ? weekdays.filter((d) => d !== i) : [...weekdays, i])}
                  className={`flex-1 py-2 rounded-md text-xs font-bold border ${
                    on ? "bg-red-600 border-red-600 text-white" : "border-slate-300 text-slate-600"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="startTime">Start time</label>
          <input id="startTime" type="time" required step={900} value={form.startTime} onChange={set("startTime")} className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="endTime">End time</label>
          <input id="endTime" type="time" required step={900} value={form.endTime} onChange={set("endTime")} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="slotMinutes">Appointment length</label>
        <select id="slotMinutes" value={form.slotMinutes} onChange={set("slotMinutes")} className={inputClass}>
          {SLOT_LENGTH_OPTIONS.map((m) => (
            <option key={m} value={m}>
              {m < 60 ? `${m} minutes` : `${m / 60} hour${m === 60 ? "" : "s"}`}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="note">
          Internal note <span className="text-slate-400">(optional)</span>
        </label>
        <input id="note" type="text" maxLength={200} value={form.note} onChange={set("note")} placeholder="e.g. Jeremy's estimates" className={inputClass} />
      </div>

      {message && (
        <p
          className={`text-sm px-3 py-2 rounded-lg border ${
            message.kind === "ok" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={busy || (repeat && weekdays.length === 0)}
        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-2.5 rounded-lg transition-colors"
      >
        {busy ? "Saving…" : "Add Availability"}
      </button>
    </form>
  );
}
