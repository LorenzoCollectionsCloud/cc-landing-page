"use client";

import Link from "next/link";
import { useState } from "react";
import { FreeTrialCta } from "@/components/cta/FreeTrialCta";
import { mainNav, site } from "@/content/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex size-10 items-center justify-center rounded-md text-brand-800"
      >
        <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 border-b border-brand-100 bg-white shadow-lg"
        >
          <nav aria-label="Main menu" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block rounded-md px-3 py-2 text-base font-medium text-brand-800 hover:bg-brand-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.platformUrl}
                  className="block rounded-md px-3 py-2 text-base text-brand-700 hover:bg-brand-50"
                >
                  Platform login
                </a>
              </li>
            </ul>
            <div className="mt-3 border-t border-brand-100 pt-4" onClick={close}>
              <FreeTrialCta variant="section" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
