"use client";

import { useEffect } from "react";

export const ATTRIBUTION_KEY = "cc_attribution";

/**
 * First-touch attribution: on the visitor's landing page, capture UTM params
 * and the landing path into sessionStorage (nothing leaves the browser until
 * the free-trial form is actually submitted — functional data, not tracking).
 */
export function UtmCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(ATTRIBUTION_KEY)) return;
      const params = new URLSearchParams(window.location.search);
      sessionStorage.setItem(
        ATTRIBUTION_KEY,
        JSON.stringify({
          sourcePath: window.location.pathname,
          utmSource: params.get("utm_source") ?? undefined,
          utmMedium: params.get("utm_medium") ?? undefined,
          utmCampaign: params.get("utm_campaign") ?? undefined,
          utmTerm: params.get("utm_term") ?? undefined,
          utmContent: params.get("utm_content") ?? undefined,
        })
      );
    } catch {
      // Storage unavailable (private mode etc.) — attribution is optional.
    }
  }, []);
  return null;
}
