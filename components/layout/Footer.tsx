import Image from "next/image";
import Link from "next/link";
import { ManageCookiesButton } from "@/components/consent/ManageCookiesButton";
import { footerNav, site } from "@/content/site";

const badges = [
  { src: "/images/badges/iso.png", alt: "ISO certified", w: 55, h: 48 },
  { src: "/images/badges/gdpr.png", alt: "GDPR compliant", w: 48, h: 48 },
  { src: "/images/badges/ico.png", alt: "ICO registered, reference C1726127", w: 84, h: 48 },
  { src: "/images/badges/pci-dss.png", alt: "PCI-DSS compliant", w: 125, h: 48 },
  { src: "/images/badges/aicpa-soc.png", alt: "AICPA SOC audited", w: 48, h: 48 },
  { src: "/images/badges/ce.png", alt: "CE certified", w: 40, h: 48 },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt="Collections Cloud logo" width={132} height={74} />
            <p className="mt-4 max-w-xs text-sm text-brand-800">
              Compliant, legally backed credit control and debt recovery
              software for UK SMEs.
            </p>
            <address className="mt-4 text-sm not-italic leading-6 text-brand-800">
              {site.legalName}
              <br />
              {site.address.street}
              <br />
              {site.address.locality}, {site.address.region}, {site.address.postalCode}
              <br />
              <a href={`mailto:${site.email}`} className="hover:text-brand-500">
                {site.email}
              </a>
              <br />
              <a href={`tel:${site.phoneInternational}`} className="hover:text-brand-500">
                {site.phone}
              </a>{" "}
              (Mon–Fri 09:00–16:00)
            </address>
          </div>

          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={`Footer ${col.heading}`}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-900">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-2">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brand-800 hover:text-brand-500"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {col.heading === "Company" && (
                  <li>
                    <ManageCookiesButton className="text-sm text-brand-800 hover:text-brand-500" />
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-brand-100 pt-8">
          {badges.map((b) => (
            <Image
              key={b.src}
              src={b.src}
              alt={b.alt}
              width={b.w}
              height={b.h}
              className="h-12 w-auto opacity-80"
            />
          ))}
        </div>

        <div className="mt-8 border-t border-brand-100 pt-6 text-xs leading-5 text-brand-800">
          <p>
            Copyright © {new Date().getFullYear()} | {site.legalName}. Company
            Number: {site.companyNumber} | VAT Number: {site.vatNumber} | ICO
            Reference: {site.icoReference}
          </p>
        </div>
      </div>
    </footer>
  );
}
