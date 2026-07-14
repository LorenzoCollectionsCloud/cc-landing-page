import Image from "next/image";
import Link from "next/link";
import { FreeTrialCta } from "@/components/cta/FreeTrialCta";
import { mainNav, site } from "@/content/site";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Collections Cloud home">
          <Image
            src="/logo.png"
            alt="Collections Cloud logo"
            width={110}
            height={62}
            priority
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-brand-800 transition-colors hover:text-brand-500"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href={site.platformUrl}
            className="text-sm text-brand-700 hover:text-brand-500"
          >
            Platform login
          </a>
          <FreeTrialCta variant="header" />
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
