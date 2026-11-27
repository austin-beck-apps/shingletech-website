import Script from "next/script";
import { ROOFMAMMOTH_KEY, ROSIE_BUSINESS_ID } from "../lib/integrations";

/**
 * Site-wide floating widgets: RoofMammoth's "Instant Roof Quote" button
 * (bottom-left) and Rosie's AI chat bubble (bottom-right). Not loaded on
 * admin pages.
 */
export default function ThirdPartyWidgets() {
  // Percent-encoding (not URLSearchParams' "+" for spaces) to match RoofMammoth's own
  // snippet: their loader parses these settings out of its script URL.
  const roofMammothSrc = ROOFMAMMOTH_KEY
    ? "https://app.roofmammoth.ai/roofcalc-embed.js?" +
      Object.entries({
        key: ROOFMAMMOTH_KEY,
        type: "floating",
        position: "bottom-left",
        text: "Instant Roof Quote",
        color: "#dc2626",
        textColor: "#ffffff",
      })
        .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
        .join("&")
    : null;

  return (
    <>
      {roofMammothSrc && <Script id="roofmammoth-widget" src={roofMammothSrc} strategy="lazyOnload" />}
      {ROSIE_BUSINESS_ID && (
        <Script
          id="rosie-chat-widget"
          src="https://widget.heyrosie.com/widget.js"
          strategy="lazyOnload"
          data-rosie-business-id={ROSIE_BUSINESS_ID}
        />
      )}
    </>
  );
}
