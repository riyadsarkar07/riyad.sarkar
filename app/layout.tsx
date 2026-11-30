import type { Metadata, Viewport } from "next";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { buildMetadata, personJsonLd } from "@/lib/seo";
import { Providers } from "@/components/providers";
import { PortfolioChrome } from "@/components/layout/portfolio-chrome";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/sections/footer";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll";
import { IntroLoader } from "@/components/effects/intro-loader";
import { NoiseOverlay } from "@/components/effects/noise-overlay";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { SoundProvider } from "@/lib/sound";
import "./globals.css";
import "./portfolio.css";

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#050b14" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={inter.variable + " " + spaceGrotesk.variable + " font-sans"}>
        <Providers>
          <SoundProvider>
            <SmoothScrollProvider />
            <IntroLoader />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
            >
              Skip to content
            </a>
            <PortfolioChrome>
              <NoiseOverlay />
              <ScrollProgress />
              <Navbar />
            </PortfolioChrome>
            <div id="main-content" tabIndex={-1}>
              {children}
            </div>
            <PortfolioChrome>
              <Footer />
            </PortfolioChrome>
          </SoundProvider>
        </Providers>
      </body>
    </html>
  );
}
