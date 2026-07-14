"use client";

import { useConsent } from "./ConsentProvider";

/** Footer link that re-opens the cookie banner (GDPR: consent must be as
 * easy to withdraw as it was to give). */
export function ManageCookiesButton({ className = "" }: { className?: string }) {
  const { openBanner } = useConsent();
  return (
    <button type="button" onClick={openBanner} className={className}>
      Cookie settings
    </button>
  );
}
