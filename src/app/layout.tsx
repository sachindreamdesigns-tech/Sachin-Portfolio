import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { FloorPlan } from "@/components/FloorPlan";

const switzer = localFont({
  variable: "--font-switzer",
  display: "swap",
  src: [
    { path: "./fonts/Switzer-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Switzer-VariableItalic.woff2", weight: "100 900", style: "italic" },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Sachin M — Designed and built",
    template: "%s — Sachin M",
  },
  description:
    "Sachin M is a product designer who builds what he designs in React. Five years across regulated pharma, fintech and enterprise. Eight works on show.",
  openGraph: {
    title: "Sachin M — Designed and built",
    description: "A product designer who ships React. Eight works on show.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ecebe7",
};

// Runs before paint: lets the title wall start hidden only when motion is allowed.
const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={switzer.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        <a
          href="#main"
          className="sign fixed left-3 top-3 z-[100] -translate-y-24 px-4 py-3 text-meta focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <FloorPlan />
        <div id="main">{children}</div>
      </body>
    </html>
  );
}
