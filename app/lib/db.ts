import "server-only";
import postgres from "postgres";

/**
 * Online booking needs both a database and a session secret for the admin
 * panel. Without them the site still works — /book falls back to
 * call/contact options and the header CTA points to the contact form.
 */
export function isBookingEnabled(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.ADMIN_SESSION_SECRET);
}

const globalForDb = globalThis as unknown as { __shingletechSql?: postgres.Sql };

export function getSql(): postgres.Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");

  // Reuse one pool across dev hot-reloads and warm serverless invocations.
  // prepare:false keeps us compatible with pooled (pgbouncer) connection strings like Neon's.
  globalForDb.__shingletechSql ??= postgres(url, {
    max: 5,
    idle_timeout: 20,
    prepare: false,
  });
  return globalForDb.__shingletechSql;
}
