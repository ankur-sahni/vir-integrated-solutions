import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/config/site";
import { pageSeo } from "@/config/seo";
import { TITLE_SUFFIX } from "@/lib/seo";
import { InvocationStrip } from "@/components/layout/InvocationStrip";
import { Header } from "@/components/layout/Header";
import { mainNav, pageNames } from "@/config/nav";
import { PageNameProvider } from "@/components/layout/PageName";
import { Footer } from "@/components/layout/Footer";
import { ContactDock } from "@/components/layout/ContactDock";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionRuntime } from "@/components/motion/MotionRuntime";
import { DeviceArtDefs } from "@/components/art/DeviceArt";
import "./globals.css";

const REVEAL_IN_VIEW =
  "document.querySelectorAll('[data-reveal],.reveal-words,[data-signal]').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.setAttribute('data-in','')})";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${pageSeo.home.title}${TITLE_SUFFIX}`, template: `%s${TITLE_SUFFIX}` },
  description: pageSeo.home.description,
  applicationName: site.name,
  // Set GOOGLE_SITE_VERIFICATION once the client verifies the domain in Search Console.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so reveal states never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0">
        <DeviceArtDefs />
        <a
          href="#main"
          className="sr-only z-[70] rounded-control bg-white px-4 py-3 font-medium text-navy shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <InvocationStrip />
        <PageNameProvider names={pageNames}>
          <Header nav={mainNav} />
          <main id="main">{children}</main>
          {/* Shows reveal content already on screen before first paint, so it never waits on JS and never delays LCP. */}
          <script dangerouslySetInnerHTML={{ __html: REVEAL_IN_VIEW }} />
          <Footer />
          <ContactDock />
        </PageNameProvider>
        <SmoothScroll />
        <MotionRuntime />
        <Analytics />
      </body>
    </html>
  );
}
