import Logo from "@/components/Logo";
import { BUSINESS_NAME } from "@/lib/site";

const navLinks = [
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why us" },
  { href: "#pricing", label: "Pricing" },
];

// Sticky blurred header from the design. The text logo stands in until the
// client sends artwork (docs/02-page-spec.md → Assets).
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          aria-label={`${BUSINESS_NAME} — home`}
          className="press inline-flex min-h-[44px] items-center"
        >
          <Logo size={38} priority />
        </a>

        <nav className="flex items-center gap-4 sm:gap-[26px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="press hidden min-h-[44px] items-center text-[14.5px] font-medium text-ink-mid hover:text-brand-700 sm:inline-flex"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pricing"
            className="press inline-flex min-h-[44px] items-center rounded-[10px] bg-accent px-5 text-sm font-bold text-accent-ink hover:brightness-105 hover:shadow-[0_8px_22px_rgba(255,122,26,0.34)]"
          >
            Book now
          </a>
        </nav>
      </div>
    </header>
  );
}
