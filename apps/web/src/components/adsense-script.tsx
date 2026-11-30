"use client";

import { useEffect } from "react";

export const ADSENSE_CLIENT = "ca-pub-5762804424232905";
const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/**
 * Injects the standard AdSense (auto ads) snippet after the window `load` event and the next idle period.
 * The tag itself is unchanged (same src, async, crossorigin); only its timing moves off the critical path.
 * A plain <script> is used instead of next/script so the tag carries no extra attributes AdSense warns about.
 */
export function AdSenseScript() {
  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const inject = () => {
      if (
        cancelled ||
        document.querySelector(`script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]`)
      )
        return;
      const s = document.createElement("script");
      s.async = true;
      s.src = ADSENSE_SRC;
      s.crossOrigin = "anonymous";
      document.head.appendChild(s);
    };

    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(inject, { timeout: 3000 });
      else timeoutId = setTimeout(inject, 1500);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
