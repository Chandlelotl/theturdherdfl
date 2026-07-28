import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { enterDelay } from "@/lib/motion";
import logo from "@/public/logo.png";
import { BUSINESS_NAME, HOURS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

/**
 * Branded 404. Not a navigable route — this is the boundary Next renders for
 * any unmatched URL, replacing its unstyled default. Kept noindex so mistyped
 * URLs never surface in search.
 */
export const metadata: Metadata = {
  title: "Page not found | The Turd Herd",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-surface-hero to-surface px-6 py-20">
      <div className="w-full max-w-[560px] text-center">
        <Image
          src={logo}
          alt={`${BUSINESS_NAME} — premier pet yard care`}
          width={150}
          height={149}
          priority
          className="enter mx-auto h-auto w-[150px]"
          style={enterDelay(0)}
        />

        <p
          className="enter mt-8 text-[13px] font-semibold tracking-[0.1em] text-brand-500 uppercase"
          style={enterDelay(70)}
        >
          Error 404
        </p>

        <h1
          className="enter mt-3 font-display text-[clamp(30px,5vw,44px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-brand-900"
          style={enterDelay(140)}
        >
          This page went out with the trash.
        </h1>

        <p
          className="enter mt-5 text-[17px] leading-[1.6] text-pretty text-ink-muted"
          style={enterDelay(210)}
        >
          We couldn&apos;t find that page — but your yard still needs us. Head
          back home or jump straight to the plans.
        </p>

        <div
          className="enter mt-9 flex flex-wrap justify-center gap-3.5"
          style={enterDelay(280)}
        >
          <Link
            href="/#pricing"
            className="press inline-flex min-h-[52px] items-center justify-center rounded-xl bg-accent px-7 text-[16.5px] font-bold text-accent-ink shadow-[0_2px_10px_rgba(255,122,26,0.28)] hover:brightness-105 hover:shadow-[0_8px_22px_rgba(255,122,26,0.34)]"
          >
            View Subscription Plans
          </Link>
          <Link
            href="/"
            className="press inline-flex min-h-[52px] items-center justify-center rounded-xl border-[1.5px] border-brand-700 bg-surface px-7 text-[15.5px] font-bold text-brand-700 hover:bg-brand-700 hover:text-white"
          >
            Back to home
          </Link>
        </div>

        <p className="enter mt-10 text-sm text-ink-soft" style={enterDelay(350)}>
          Need a hand?{" "}
          <a
            href={PHONE_HREF}
            className="press font-semibold text-brand-500 underline underline-offset-4 hover:text-brand-600"
          >
            {PHONE_DISPLAY}
          </a>{" "}
          · {HOURS}
        </p>
      </div>
    </main>
  );
}
