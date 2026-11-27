/** Booking constants shared by the public widget, admin panel, and API. */

export const BOOKING_SERVICES = [
  "Roof Inspection / Estimate",
  "Roof Replacement",
  "Roof Repair",
  "Storm Damage / Insurance Claim",
  "Metal Roofing",
  "Siding",
  "Commercial Roofing",
  "Other",
] as const;

/**
 * Where a booking came from. Link each channel to /book?source=<key> —
 * e.g. the Google Business Profile appointment link and the Facebook
 * "Book Now" button — so the admin panel shows which channel drives bookings.
 */
export const BOOKING_SOURCES = {
  website: "Website",
  google: "Google",
  facebook: "Facebook",
} as const;

export type BookingSource = keyof typeof BOOKING_SOURCES;

export function normalizeSource(value: unknown): BookingSource {
  return typeof value === "string" && Object.hasOwn(BOOKING_SOURCES, value)
    ? (value as BookingSource)
    : "website";
}

export const APPOINTMENT_STATUSES = {
  scheduled: "Scheduled",
  completed: "Completed",
  no_show: "No-show",
  cancelled: "Cancelled",
} as const;

export type AppointmentStatus = keyof typeof APPOINTMENT_STATUSES;

export function isAppointmentStatus(value: unknown): value is AppointmentStatus {
  return typeof value === "string" && Object.hasOwn(APPOINTMENT_STATUSES, value);
}

export const SLOT_LENGTH_OPTIONS = [30, 45, 60, 90, 120] as const;

export interface PublicSlot {
  start: string; // ISO UTC
  end: string; // ISO UTC
}
