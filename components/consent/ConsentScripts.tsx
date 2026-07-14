"use client";

import Script from "next/script";
import { useConsent } from "./ConsentProvider";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * The ONLY place third-party scripts are mounted.
 *
 * Default deny by construction: GTM is not merely paused — its <script> tag
 * simply never exists until the visitor grants Statistics or Marketing. If
 * the banner fails to load or the consent cookie is corrupt, `consent` stays
 * null and nothing loads. Google Consent Mode v2 signals are still set so
 * tags inside GTM respect the per-category decision.
 */
export function ConsentScripts() {
  const { consent } = useConsent();

  const statistics = consent?.categories.statistics ?? false;
  const marketing = consent?.categories.marketing ?? false;

  if (!GTM_ID || (!statistics && !marketing)) return null;

  return (
    <>
      <Script id="gtm-consent-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: 'denied'
          });
          gtag('consent', 'update', {
            analytics_storage: ${statistics ? "'granted'" : "'denied'"},
            ad_storage: ${marketing ? "'granted'" : "'denied'"},
            ad_user_data: ${marketing ? "'granted'" : "'denied'"},
            ad_personalization: ${marketing ? "'granted'" : "'denied'"}
          });
        `}
      </Script>
      <Script id="gtm-loader" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}
      </Script>
    </>
  );
}
