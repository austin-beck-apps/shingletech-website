"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { FaCalendarCheck, FaCheckCircle, FaClock, FaPhone, FaArrowLeft } from "react-icons/fa";
import { BOOKING_SERVICES, BOOKING_SOURCES, type BookingSource, type PublicSlot } from "../lib/booking-shared";
import { dateKey, formatDateKey, formatDateLong, formatTime } from "../lib/time";
import { sendOfficeNotification } from "../lib/web3forms";
import { BUSINESS } from "../lib/business";

type Confirmation = { start: string; end: string; name: string; address: string; service: string };

const EMPTY_FORM = { name: "", phone: "", email: "", address: "", service: BOOKING_SERVICES[0] as string, notes: "", company: "" };

function googleCalendarUrl(c: Confirmation) {
  const fmt = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `ShingleTech — ${c.service}`,
    dates: `${fmt(c.start)}/${fmt(c.end)}`,
    details: `Your free estimate appointment with ShingleTech. Questions? Call ${BUSINESS.phone}.`,
    location: c.address,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function reportConversion() {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (!gtag) return;
  gtag("event", "conversion", { send_to: "AW-17928984102/cptECIiLivIbEKasmuVC" });
  gtag("event", "appointment_booked");
}

export default function BookingWidget({ source }: { source: BookingSource }) {
  const [slots, setSlots] = useState<PublicSlot[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<PublicSlot | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const timesRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Each step replaces the card's contents; bring the top of the card back into view so phone
  // users don't land halfway down a form they haven't seen.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [slot, confirmation]);

  const chooseDay = (key: string) => {
    setDay(key);
    // On phones the time list sits below the fold after picking a day.
    requestAnimationFrame(() => {
      const el = timesRef.current;
      if (el && el.getBoundingClientRect().bottom > window.innerHeight - 120) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const loadSlots = useCallback(async () => {
    setLoadError(false);
    try {
      const res = await fetch("/api/booking/slots?days=60", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { slots: PublicSlot[] };
      setSlots(data.slots);
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  const days = useMemo(() => {
    const byDay = new Map<string, PublicSlot[]>();
    for (const s of slots ?? []) {
      const key = dateKey(new Date(s.start));
      byDay.set(key, [...(byDay.get(key) ?? []), s]);
    }
    return byDay;
  }, [slots]);

  useEffect(() => {
    if (!day && days.size > 0) setDay(days.keys().next().value ?? null);
  }, [day, days]);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, start: slot.start, source }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please call us.");
        if (res.status === 409) {
          setSlot(null);
          await loadSlots();
        }
        return;
      }

      const booked: Confirmation = {
        start: data.start,
        end: data.end,
        name: form.name,
        address: form.address,
        service: form.service,
      };
      setConfirmation(booked);
      reportConversion();

      // The booking is already saved; a failed email notification shouldn't alarm the customer.
      sendOfficeNotification(
        `New Appointment Booked - ${formatDateLong(booked.start)} at ${formatTime(booked.start)}`,
        [
          `A new appointment was booked online (via ${BOOKING_SOURCES[source]}).`,
          "",
          `When: ${formatDateLong(booked.start)} at ${formatTime(booked.start)} (Central)`,
          `Service: ${form.service}`,
          `Address: ${form.address}`,
          "",
          `Name: ${form.name}`,
          `Phone: ${form.phone}`,
          `Email: ${form.email}`,
          ...(form.notes ? ["", "Notes:", form.notes] : []),
          "",
          `Manage appointments: ${window.location.origin}/admin`,
        ].join("\n"),
        form.email
      ).catch((err) => console.error("Booking notification failed", err));
    } catch {
      setError("Something went wrong. Please call us.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div ref={topRef} className="scroll-mt-28 bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-10 text-center">
        <FaCheckCircle className="text-green-600 text-5xl mx-auto mb-4" aria-hidden />
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">You&apos;re booked!</h2>
        <p className="text-lg text-slate-700 mb-1">
          {formatDateLong(confirmation.start)} at {formatTime(confirmation.start)}
        </p>
        <p className="text-slate-500 mb-6">{confirmation.address}</p>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          Thanks, {confirmation.name.split(" ")[0]}! We&apos;ll reach out before your appointment to confirm.
          Need to change anything? Call us at{" "}
          <a href={BUSINESS.phoneHref} className="text-red-600 font-semibold">{BUSINESS.phone}</a>.
        </p>
        <a
          href={googleCalendarUrl(confirmation)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-bold transition-colors"
        >
          <FaCalendarCheck aria-hidden /> Add to Google Calendar
        </a>
      </div>
    );
  }

  if (loadError) {
    return (
      <Fallback message="We couldn't load available times right now." />
    );
  }

  if (slots === null) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-10 text-center text-slate-500" aria-live="polite">
        Loading available times…
      </div>
    );
  }

  if (slots.length === 0) {
    return <Fallback message="All of our online appointment times are currently booked." />;
  }

  const daySlots = day ? days.get(day) ?? [] : [];

  return (
    <div ref={topRef} className="scroll-mt-28 bg-white rounded-2xl shadow-lg border border-slate-100 p-4 sm:p-6 md:p-10">
      {!slot ? (
        <>
          <div className="flex items-baseline justify-between gap-3 mb-3 md:mb-4">
            <h2 className="text-lg md:text-xl font-bold text-slate-900">1. Choose a day</h2>
            {days.size > 3 && <span className="text-xs text-slate-500 md:hidden">Swipe for more →</span>}
          </div>
          <div
            className="flex gap-2 md:gap-3 overflow-x-auto snap-x snap-mandatory overscroll-x-contain pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 md:mb-8"
            role="listbox"
            aria-label="Available days"
          >
            {[...days.entries()].map(([key, list]) => {
              const [weekday, monthDay] = formatDateKey(key, "short").split(", ");
              const selected = key === day;
              return (
                <button
                  key={key}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => chooseDay(key)}
                  className={`snap-start flex-shrink-0 w-[4.75rem] md:w-24 rounded-xl border-2 px-2 py-2.5 md:py-3 text-center transition-colors ${
                    selected
                      ? "border-red-600 bg-red-50 text-red-700"
                      : "border-slate-200 hover:border-slate-300 text-slate-700"
                  }`}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide">{weekday}</div>
                  <div className="text-base md:text-lg font-bold whitespace-nowrap">{monthDay}</div>
                  <div className="text-xs text-slate-500 mt-0.5 md:mt-1">{list.length} open</div>
                </button>
              );
            })}
          </div>

          {day && (
            <>
              <h2 ref={timesRef} className="scroll-mt-28 text-lg md:text-xl font-bold text-slate-900 mb-3 md:mb-4">
                2. Choose a time{" "}
                <span className="block sm:inline font-normal text-slate-500 text-sm sm:text-base">
                  <span className="hidden sm:inline">— </span>
                  {formatDateKey(day)}
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 md:gap-3">
                {daySlots.map((s) => (
                  <button
                    key={s.start}
                    type="button"
                    onClick={() => {
                      setSlot(s);
                      setError("");
                    }}
                    className="flex items-center justify-center gap-2 min-h-12 rounded-lg border-2 border-slate-200 hover:border-red-600 hover:bg-red-50 hover:text-red-700 active:bg-red-50 px-3 py-3 font-semibold text-slate-800 whitespace-nowrap transition-colors"
                  >
                    <FaClock className="text-sm opacity-60" aria-hidden />
                    {formatTime(s.start)}
                  </button>
                ))}
              </div>
              <p className="text-sm text-slate-500 mt-4">All times are Central Time.</p>
            </>
          )}
          {error && <p className="mt-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">{error}</p>}
        </>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <button
            type="button"
            onClick={() => setSlot(null)}
            className="inline-flex items-center gap-2 -my-2 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800"
          >
            <FaArrowLeft aria-hidden /> Change time
          </button>
          <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 md:px-5 md:py-4">
            <div className="text-sm text-red-700 font-semibold">Your appointment</div>
            <div className="text-lg font-bold text-slate-900">
              {formatDateLong(slot.start)} at {formatTime(slot.start)}
            </div>
          </div>

          <h2 className="text-xl font-bold text-slate-900">3. Your details</h2>

          {error && <p className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">{error}</p>}

          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Name" name="name" value={form.name} onChange={update} autoComplete="name" enterKeyHint="next" required />
            <Field label="Phone" name="phone" type="tel" inputMode="tel" value={form.phone} onChange={update} autoComplete="tel" enterKeyHint="next" required />
          </div>
          <Field label="Email" name="email" type="email" inputMode="email" autoCapitalize="none" value={form.email} onChange={update} autoComplete="email" enterKeyHint="next" required />
          <Field
            label="Property address"
            name="address"
            value={form.address}
            onChange={update}
            autoComplete="street-address"
            placeholder="Street, city, ZIP"
            required
          />
          <div>
            <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">
              What do you need? *
            </label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={update}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-base text-slate-900 bg-white"
            >
              {BOOKING_SERVICES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-2">
              Anything we should know? <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              value={form.notes}
              onChange={update}
              maxLength={2000}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-base text-slate-900 bg-white"
              placeholder="Leaks, storm damage, gate codes, best way to reach you…"
            />
          </div>
          {/* Honeypot for bots — hidden from people and screen readers */}
          <div className="hidden" aria-hidden>
            <label>
              Company <input name="company" value={form.company} onChange={update} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-colors text-lg disabled:bg-red-400 disabled:cursor-not-allowed shadow-lg"
          >
            {submitting ? "Booking…" : "Confirm Appointment"}
          </button>
          <p className="text-xs text-slate-500 text-center">
            Free, no-obligation estimate. We&apos;ll only use your info to contact you about this appointment.
          </p>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement> & { name: string }) {
  return (
    <div>
      <label htmlFor={props.name} className="block text-sm font-medium text-slate-700 mb-2">
        {label} {props.required && "*"}
      </label>
      <input
        id={props.name}
        type="text"
        {...props}
        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-base text-slate-900 bg-white"
      />
    </div>
  );
}

function Fallback({ message }: { message: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-10 text-center">
      <p className="text-lg text-slate-700 mb-6">{message} We&apos;d still love to help — reach us directly:</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
        >
          <FaPhone aria-hidden /> {BUSINESS.phone}
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center border-2 border-slate-200 hover:border-slate-300 text-slate-800 px-8 py-4 rounded-lg font-bold transition-colors"
        >
          Send Us a Message
        </Link>
      </div>
    </div>
  );
}
