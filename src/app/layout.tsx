import PortfolioIsland from "@/components/portfolio-island";
import PortfolioMotion from "@/components/portfolio-motion";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Doto, Old_Standard_TT } from "next/font/google";
import "./globals.css";
import "./bento-portfolio.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: "variable",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-mono",
});

const dot = Doto({subsets:["latin"],weight:"variable",axes:["ROND"],variable:"--font-dot"});
const display = Old_Standard_TT({subsets:["latin"],weight:"400",variable:"--font-display",display:"swap"});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | Software Developer`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name} | Software Developer`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "portfolio-root min-h-screen bg-background font-sans antialiased relative",
          sans.variable,
          geistMono.variable,
          dot.variable,
          display.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} storageKey="portfolio-theme">
          <TooltipProvider delayDuration={0}>
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4">Skip to content</a>
            <PortfolioMotion />
            <PortfolioIsland />
            <div className="portfolio-original-shell relative z-10">{children}</div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
