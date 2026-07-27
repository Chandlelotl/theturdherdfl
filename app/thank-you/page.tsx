import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { enterDelay } from "@/lib/motion";
import logo from "@/public/logo.png";
import PixelPurchase from "@/components/PixelPurchase";
import { BUSINESS_NAME, HOURS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "You're in! | The Turd Herd",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-surface-hero to-surface px-6 py-20">
      <PixelPurchase />

      <div className="w-full max-w-[560px] text-center">
        {/* Room here for the full stacked lockup as supplied. */}
        <Image
          src={logo}
          alt={`${BUSINESS_NAME} — premier pet yard care`}
          width={180}
          height={179}
          priority
          className="enter mx-auto h-auto w-[180px]"
          style={enterDelay(0)}
        />

        <h1
          style={enterDelay(70)}
          className="enter mt-8 font-display text-[clamp(34px,5vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-brand-900"
        >
          You&apos;re in! 🎉
        </h1>
        <p
          className="enter mt-5 text-[17px] leading-[1.6] text-pretty text-ink-muted"
          style={enterDelay(140)}
        >
          Thanks for joining The Turd Herd. Check your email for your receipt —
          we&apos;ll text you shortly to confirm your first sweep during your
          preferred window.
        </p>

        <div
          className="enter mt-9 flex flex-wrap justify-center gap-3.5"
          style={enterDelay(210)}
        >
          <a
            href={PHONE_HREF}
            className="press inline-flex min-h-[52px] items-center justify-center rounded-xl bg-accent px-7 text-[16.5px] font-bold text-accent-ink shadow-[0_2px_10px_rgba(255,122,26,0.28)] hover:brightness-105 hover:shadow-[0_8px_22px_rgba(255,122,26,0.34)]"
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/"
            className="press inline-flex min-h-[52px] items-center justify-center rounded-xl border-[1.5px] border-brand-700 bg-surface px-7 text-[15.5px] font-bold text-brand-700 hover:bg-brand-700 hover:text-white"
          >
            Back to home
          </Link>
        </div>

        <p className="enter mt-8 text-sm text-ink-soft" style={enterDelay(280)}>
          {HOURS}
        </p>
      </div>
    </main>
  );
}
