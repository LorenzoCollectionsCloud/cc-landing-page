import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * 301s from the old WordPress URL structure — preserves the domain
   * authority already earned by those URLs. Next.js normalises trailing
   * slashes automatically, so one rule covers /old and /old/.
   */
  async redirects() {
    const map: [from: string, to: string][] = [
      ["/home", "/"],
      ["/debt-recovery-pricing-plans", "/pricing"],
      ["/our-services-no-sign-up-required", "/services"],
      ["/credit-control-faqs", "/faqs"],
      ["/contact-collections-cloud", "/contact"],
      ["/tc", "/terms"],
    ];
    return map.map(([source, destination]) => ({
      source,
      destination,
      permanent: true, // 308/301 — search engines transfer ranking signals
    }));
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
