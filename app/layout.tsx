import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/config/site";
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

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} | IT Infrastructure in Chandigarh & Mohali`, template: `%s | ${site.name}` },
  description: site.description,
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
