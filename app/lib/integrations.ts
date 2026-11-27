/**
 * Third-party widget configuration. These IDs are public (they appear in
 * the page source), so known values are set here as defaults; an
 * environment variable overrides each one. A widget renders nothing while
 * its ID is empty.
 *
 * - ROOFMAMMOTH_KEY: RoofMammoth.ai calculator embed ID — the code after
 *   /embed/ in the calculator's Direct Link (Calculators → your calculator →
 *   Embed). Override: NEXT_PUBLIC_ROOFMAMMOTH_KEY.
 * - ROSIE_BUSINESS_ID: Rosie AI chat widget business ID (Rosie admin →
 *   Settings → Website Widgets). Override: NEXT_PUBLIC_ROSIE_BUSINESS_ID.
 */
export const ROOFMAMMOTH_KEY =
  process.env.NEXT_PUBLIC_ROOFMAMMOTH_KEY?.trim() || "315a3f37-43d3-40ac-8ee0-96988802c884";
// Rosie is off until its widget is activated on Rosie's side (its settings
// API returned 404 for our ID). To turn it on, set the default below to
// "dba91992-08e0-4e0f-80d6-d659537d5b42" or set NEXT_PUBLIC_ROSIE_BUSINESS_ID.
export const ROSIE_BUSINESS_ID = process.env.NEXT_PUBLIC_ROSIE_BUSINESS_ID?.trim() || "";

export function roofMammothEmbedUrl(): string {
  return `https://app.roofmammoth.ai/embed/${encodeURIComponent(ROOFMAMMOTH_KEY)}`;
}
