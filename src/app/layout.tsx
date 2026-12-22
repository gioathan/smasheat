import type { Metadata, Viewport } from "next";
import {
  Archivo_Narrow,
  Bebas_Neue,
  DM_Sans,
  Fira_Sans_Condensed,
  Fira_Sans_Extra_Condensed,
  Manrope,
} from "next/font/google";
import "./globals.css";

const headlineFont = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
});

const labelFont = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const copyFont = DM_Sans({
  subsets: ["latin"],
});

// Bebas Neue, Archivo Narrow and DM Sans have no Greek letters. These
// look-alikes sit right after each one in the font stacks, so the browser
// uses them only for Greek characters; English text is unchanged. Not
// preloaded: their files download only when Greek is on screen.
const headlineGreekFont = Fira_Sans_Extra_Condensed({
  subsets: ["greek"],
  // One heavy weight only, so headlines match Bebas Neue's weight at 400.
  weight: ["700"],
  preload: false,
});

const labelGreekFont = Fira_Sans_Condensed({
  subsets: ["greek"],
  weight: ["500", "600", "700"],
  preload: false,
});

const copyGreekFont = Manrope({
  subsets: ["greek"],
  preload: false,
});

type LoadedFont = { style: { fontFamily: string } };

/**
 * "Latin font, Greek font, fallbacks". next/font's own fallback (a resized
 * local Arial, which does have Greek letters) must come after the Greek
 * font, or Greek text is drawn in Arial instead.
 */
function fontStack(latin: LoadedFont, greek: LoadedFont): string {
  const [latinFamily, ...latinFallbacks] = latin.style.fontFamily.split(/,\s*/);
  const [greekFamily, ...greekFallbacks] = greek.style.fontFamily.split(/,\s*/);
  return [latinFamily, greekFamily, ...latinFallbacks, ...greekFallbacks].join(", ");
}

const fontStacks = {
  "--font-headline-stack": fontStack(headlineFont, headlineGreekFont),
  "--font-label-stack": fontStack(labelFont, labelGreekFont),
  "--font-copy-stack": fontStack(copyFont, copyGreekFont),
} as React.CSSProperties;

export const metadata: Metadata = {
  title: "Smasheat · Smash Burgers in Patras · Notara 60",
  description:
    "Smasheat is the smash burger house of Patras. 100% beef patties smashed to order, buttermilk fried chicken burgers, loaded fries and nine house dips. Notara 60 · Tue–Sun 14:00–23:30.",
};

export const viewport: Viewport = {
  themeColor: "#FFF4E6",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      style={fontStacks}
    >
      <body>{children}</body>
    </html>
  );
}
