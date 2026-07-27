import Image from "next/image";
import logoMark from "@/public/logo-mark.png";
import { BUSINESS_NAME } from "@/lib/site";

type Props = {
  /** `dark` = sitting on the dark green footer. */
  tone?: "light" | "dark";
  /** Rendered size of the badge in px. */
  size?: number;
  /** Load eagerly — set for the header, which is above the fold. */
  priority?: boolean;
  className?: string;
};

/**
 * Client logo: the badge plus the business name set in Bricolage.
 *
 * The supplied artwork is a stacked lockup whose "THE TURD HERD" type is dark
 * green — unreadable on the footer and far too tall for a 73px header. So the
 * badge is used as the mark and the name is set in type, which also keeps it
 * legible at small sizes and recolourable per surface. The full lockup
 * (public/logo.png) is used where there's room for it, e.g. /thank-you.
 */
export default function Logo({
  tone = "light",
  size = 36,
  priority = false,
  className = "",
}: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={logoMark}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        priority={priority}
        className="shrink-0"
      />
      <span
        className={`font-display text-[19px] font-extrabold tracking-[-0.02em] ${
          tone === "dark" ? "text-white" : "text-brand-700"
        }`}
      >
        {BUSINESS_NAME}
      </span>
    </span>
  );
}
