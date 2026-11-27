"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import {
  APPOINTMENT_STATUSES,
  BOOKING_SOURCES,
  type AppointmentStatus,
} from "@/app/lib/booking-shared";
import { formatDateShort, formatTime } from "@/app/lib/time";

export interface AppointmentView {
  id: number;
  start: string;
  end: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  notes: string | null;
  staffNotes: string | null;
  source: string;
  status: AppointmentStatus;
  createdAt: string;
}

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  scheduled: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-green-50 text-green-700 border-green-200",
  no_show: "bg-amber-50 text-amber-800 border-amber-200",
  cancelled: "bg-slate-100 text-slate-500 border-slate-200",
};

export default function AppointmentCard({ appointment: a }: { appointment: AppointmentView }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editingNotes, setEditingNotes] = useState(false);
  const [staffNotes, setStaffNotes] = useState(a.staffNotes ?? "");

  const patch = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/appointments/${a.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setError((await res.json()).error || "Update failed");
        return false;
      }
      router.refresh();
      return true;
    } finally {
      setBusy(false);
    }
  };

  const changeStatus = async (status: AppointmentStatus) => {
    if (status === "cancelled" && !confirm(`Cancel ${a.name}'s appointment? The time slot will open up for booking again.`)) {
      return;
    }
    await patch({ status });
  };

  const sourceLabel = BOOKING_SOURCES[a.source as keyof typeof BOOKING_SOURCES] ?? a.source;
  const cancelled = a.status === "cancelled";

  return (
    <article className={`bg-white rounded-xl border border-slate-200 p-5 ${cancelled ? "opacity-60" : ""}`}>
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="sm:w-28 flex-shrink-0">
          <div className="text-lg font-bold">{formatTime(a.start)}</div>
          <div className="text-xs text-slate-500">to {formatTime(a.end)}</div>
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`text-lg font-bold ${cancelled ? "line-through" : ""}`}>{a.name}</h3>
            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{a.service}</span>
            <span className="text-xs font-semibold bg-red-50 text-red-700 px-2 py-0.5 rounded-full">via {sourceLabel}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-1.5 text-sm">
            <a href={`tel:${a.phone}`} className="flex items-center gap-2 text-slate-700 hover:text-red-600">
              <FaPhone className="text-slate-400" aria-hidden /> {a.phone}
            </a>
            <a href={`mailto:${a.email}`} className="flex items-center gap-2 text-slate-700 hover:text-red-600 break-all">
              <FaEnvelope className="text-slate-400" aria-hidden /> {a.email}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-700 hover:text-red-600"
            >
              <FaMapMarkerAlt className="text-slate-400" aria-hidden /> {a.address}
            </a>
          </div>
          {a.notes && (
            <p className="text-sm text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
              <span className="font-semibold">Customer notes:</span> {a.notes}
            </p>
          )}

          {editingNotes ? (
            <div className="space-y-2">
              <textarea
                value={staffNotes}
                onChange={(e) => setStaffNotes(e.target.value)}
                rows={3}
                maxLength={2000}
                placeholder="Private notes for the team (customers never see these)"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    if (await patch({ staffNotes })) setEditingNotes(false);
                  }}
                  className="text-sm bg-slate-900 text-white px-3 py-1.5 rounded-md font-semibold disabled:opacity-50"
                >
                  Save notes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStaffNotes(a.staffNotes ?? "");
                    setEditingNotes(false);
                  }}
                  className="text-sm text-slate-600 px-3 py-1.5"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingNotes(true)}
              className="text-left text-sm text-slate-500 hover:text-slate-800"
            >
              {a.staffNotes ? (
                <span><span className="font-semibold">Team notes:</span> {a.staffNotes}</span>
              ) : (
                "+ Add team notes"
              )}
            </button>
          )}
          {error && <p className="text-sm text-red-700">{error}</p>}
          <p className="text-xs text-slate-400">Booked {formatDateShort(a.createdAt)} at {formatTime(a.createdAt)}</p>
        </div>

        <div className="sm:w-40 flex-shrink-0">
          <label htmlFor={`status-${a.id}`} className="sr-only">Status</label>
          <select
            id={`status-${a.id}`}
            value={a.status}
            disabled={busy}
            onChange={(e) => changeStatus(e.target.value as AppointmentStatus)}
            className={`w-full text-sm font-semibold border rounded-lg px-3 py-2 ${STATUS_STYLES[a.status]}`}
          >
            {Object.entries(APPOINTMENT_STATUSES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>
    </article>
  );
}
