"use client";

import { useEffect, useRef, useState } from "react";
import { loadIframeResizer, ocWidgetSrc, type OcWidgetConfig } from "../lib/oc-widget";

type ResizedFrame = HTMLIFrameElement & { iFrameResizer?: { removeListeners: () => void } };

/**
 * One Owens Corning widget (see lib/oc-widget.ts). The iframe is created only
 * once the box scrolls near the viewport, then auto-sized to its content.
 */
export default function OcWidget({
  widget,
  title,
  minHeight = 400,
  maxHeight,
  className = "",
}: {
  widget: OcWidgetConfig;
  title: string;
  minHeight?: number;
  /** Cap the height; the widget then scrolls inside its frame. */
  maxHeight?: number;
  className?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<ResizedFrame>(null);
  const [src, setSrc] = useState<string | null>(null);
  const widgetKey = JSON.stringify(widget);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        setSrc(ocWidgetSrc(JSON.parse(widgetKey) as OcWidgetConfig));
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [widgetKey]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!src || !frame) return;
    let cancelled = false;
    loadIframeResizer()
      .then((iFrameResize) => {
        if (cancelled) return;
        iFrameResize(
          maxHeight ? { minHeight, maxHeight, scrolling: "auto", warningTimeout: 0 } : { minHeight, warningTimeout: 0 },
          frame
        );
      })
      .catch(() => {
        // Without the resizer the widget still shows at its minimum height.
      });
    return () => {
      cancelled = true;
      frame.iFrameResizer?.removeListeners();
    };
  }, [src, minHeight, maxHeight]);

  return (
    <div ref={boxRef} className={className} role="region" aria-label={title} style={{ minHeight }}>
      {src && (
        <iframe
          ref={frameRef}
          src={src}
          title={title}
          className="block w-px min-w-full border-0"
          style={{ height: minHeight }}
        />
      )}
    </div>
  );
}
