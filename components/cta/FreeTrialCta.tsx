import Link from "next/link";

type Variant = "header" | "section" | "hero";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 " +
  "transition-colors shadow-sm";

const variants: Record<Variant, string> = {
  header: `${base} px-4 py-2 text-sm`,
  section: `${base} px-6 py-3 text-base`,
  hero: `${base} px-8 py-4 text-lg`,
};

/**
 * THE single primary CTA of the whole site. Every conversion path ends here —
 * do not introduce competing primary buttons elsewhere.
 */
export function FreeTrialCta({
  variant = "section",
  label = "Start Your Free Trial",
  className = "",
}: {
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  return (
    <Link href="/free-trial" className={`${variants[variant]} ${className}`}>
      {label}
      <svg
        aria-hidden="true"
        className="size-4"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </Link>
  );
}
