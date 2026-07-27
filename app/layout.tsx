import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Outfit } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import RevealObserver from "@/components/RevealObserver";
import { BUSINESS_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Faces from the approved design, self-hosted by next/font with swap enabled.
const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const TITLE = "The Turd Herd | Orlando Pet Waste Removal & Yard Care";
const DESCRIPTION =
  "Eco-friendly dog poop removal in Orlando, FL. Vet-grade yard sanitizing, gate-lock video confirmation, and instant 60-second online booking.";

// docs/05-seo-analytics.md. OG/Twitter images come from app/opengraph-image.tsx,
// which Next resolves automatically against metadataBase.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BUSINESS_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#123b24",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        {/* Marks the document as JS-capable before first paint, so reveal
            targets only start hidden when something can un-hide them.
            Without JS the content renders plainly, with no motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <RevealObserver />
        <MetaPixel />
      </body>
    </html>
  );
}
