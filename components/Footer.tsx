import Logo from "@/components/Logo";
import {
  BUSINESS_NAME,
  HOURS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_DOMAIN,
  TAGLINE,
  socials,
} from "@/lib/site";

const exploreLinks = [
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why us" },
  { href: "#pricing", label: "Pricing" },
  { href: "#areas", label: "Service areas" },
];

const columnHeading =
  "mb-3.5 text-[13px] font-bold tracking-[0.08em] text-on-dark-soft uppercase";
// Touch targets clear 44px on mobile (CLAUDE.md rule 8); desktop keeps the
// design's tighter rhythm, where pointer accuracy isn't the constraint.
const footerLink =
  "press inline-flex min-h-[44px] items-center text-sm text-on-dark-strong hover:text-white md:min-h-0";
const footerList = "flex flex-col gap-0 md:gap-2.5";

// docs/02-page-spec.md §5 (footer half), laid out per the approved design.
// Bottom padding keeps the phone number clear of the sticky mobile CTA.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-800">
      <div className="mx-auto max-w-[1140px] px-6 pt-14 pb-6">
        <div className="flex flex-wrap justify-between gap-9 border-b border-white/12 pb-10">
          <div className="max-w-[300px]">
            <Logo tone="dark" size={40} className="mb-3.5" />
            <p className="text-sm leading-[1.6] text-on-dark-soft">{TAGLINE}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={columnHeading}>Explore</h2>
            <ul className={footerList}>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnHeading}>Contact</h2>
            <ul className={footerList}>
              <li>
                <a
                  href={PHONE_HREF}
                  className="press inline-flex min-h-[44px] items-center text-sm font-semibold text-on-dark-strong hover:text-white"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-sm text-on-dark-soft">{HOURS}</li>
            </ul>
          </div>

          <div>
            <h2 className={columnHeading}>Follow us</h2>
            {/* TODO Phase 5: swap for real profile links once the client sends them. */}
            <ul className={footerList}>
              {socials.map((social) => (
                <li key={social.name}>
                  <span
                    title={`${social.name} — link coming soon`}
                    className="text-sm text-on-dark-faint"
                  >
                    {social.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-5 pb-[90px] text-[13px] text-on-dark-faint md:pb-5">
          <span>
            © {year} {BUSINESS_NAME} · Orlando, FL
          </span>
          <span>{SITE_DOMAIN}</span>
        </div>
      </div>
    </footer>
  );
}
