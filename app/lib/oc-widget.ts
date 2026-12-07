/**
 * Owens Corning contractor widgets (owenscorning.com/roofing/widgets).
 *
 * OC's official loader (apis.owenscorning.com/client/widget.js) just scans
 * the page for mount divs and drops an iframe into each, resized with
 * iframe-resizer. We build those same iframes ourselves instead, because the
 * loader:
 * - runs only once per page load (it sets window.oc_widget_loaded), so it
 *   leaves mounts empty after Next.js client-side navigation;
 * - builds owenscorning.com/public_widgets/... URLs whose 301 to /en-us/
 *   carries X-Frame-Options: SAMEORIGIN, which aborts the iframe in Chrome
 *   (the final /en-us/ pages allow framing);
 * - loads every widget up front, and the embedded apps are heavy enough to
 *   delay taps on the page for over a second.
 *
 * The URLs and query parameters below mirror widget.js; if a widget stops
 * loading, compare against the current copy of that file.
 */

const OC_WIDGET_BASE = "https://www.owenscorning.com/en-us/public_widgets";

export type OcWidgetConfig =
  | { kind: "visualizer"; zip: string }
  | { kind: "shingle"; shingle: string; view?: string; layout?: string; style?: string; allowedColors?: string }
  | {
      kind: "warranty";
      standard?: boolean;
      tprs?: boolean;
      systemProtection?: boolean;
      preferredProtection?: boolean;
      platinumProtection?: boolean;
    }
  | { kind: "tprs" }
  | { kind: "design_and_inspire" };

/** Same analytics parameters widget.js sends; OC uses them to attribute widget traffic. */
function siteParams(): string {
  return new URLSearchParams({
    widget: "true",
    sitedomain: window.location.host,
    sitepath: window.location.pathname,
    siteurl: window.location.href,
  }).toString();
}

/** Builds a widget's iframe URL. Browser-only (reads window.location). */
export function ocWidgetSrc(config: OcWidgetConfig): string {
  const site = siteParams();
  switch (config.kind) {
    case "visualizer":
      return `https://roofvisualizer.owenscorning.com/?zip=${encodeURIComponent(config.zip)}&${site}`;
    case "shingle": {
      const params = new URLSearchParams({
        view: config.view ?? "house",
        style: config.style ?? "default",
        layout: config.layout ?? "row",
        allowedcolors: config.allowedColors ?? "",
      });
      return `${OC_WIDGET_BASE}/shingle/${encodeURIComponent(config.shingle)}?${params}&${site}`;
    }
    case "warranty": {
      const extended =
        config.tprs || config.systemProtection || config.preferredProtection || config.platinumProtection;
      const params = new URLSearchParams({
        // widget.js shows standard coverage whenever no extended tier is chosen.
        standard: String(Boolean(config.standard || !extended)),
        tprs: String(Boolean(config.tprs)),
        systemProtection: String(Boolean(config.systemProtection)),
        preferredProtection: String(Boolean(config.preferredProtection)),
        platinumProtection: String(Boolean(config.platinumProtection)),
      });
      return `${OC_WIDGET_BASE}/warranty?${site}&${params}`;
    }
    case "tprs":
    case "design_and_inspire":
      return `${OC_WIDGET_BASE}/${config.kind}?${site}`;
  }
}

type IFrameResize = (options: Record<string, unknown>, target: HTMLIFrameElement) => unknown;

// The parent-side half of iframe-resizer; OC's widget pages include the child half.
// Same version widget.js loads.
const IFRAME_RESIZER_SRC = "https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.min.js";
let resizerPromise: Promise<IFrameResize> | null = null;

export function loadIframeResizer(): Promise<IFrameResize> {
  const existing = (window as unknown as { iFrameResize?: IFrameResize }).iFrameResize;
  if (existing) return Promise.resolve(existing);
  resizerPromise ??= new Promise<IFrameResize>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = IFRAME_RESIZER_SRC;
    script.async = true;
    script.onload = () => {
      const loaded = (window as unknown as { iFrameResize?: IFrameResize }).iFrameResize;
      if (loaded) resolve(loaded);
      else reject(new Error("iframe-resizer did not load"));
    };
    script.onerror = () => {
      resizerPromise = null;
      reject(new Error("iframe-resizer failed to load"));
    };
    document.head.appendChild(script);
  });
  return resizerPromise;
}
