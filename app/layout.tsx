import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Oswald } from "next/font/google";
import { Analytics } from "@/components/seo/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { localBusinessJsonLd, site, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.seoTitle,
    template: "%s | Z1 Concepts",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "car wash in Manjeri",
    "car washing services in Manjeri",
    "car cleaning in Manjeri",
    "foam wash in Manjeri",
    "professional car wash Manjeri",
    "Z1 Concepts",
    "Kizhakkethala",
  ],
  openGraph: {
    title: site.seoTitle,
    description: site.description,
    locale: "en_IN",
    type: "website",
    siteName: site.name,
    images: [
      {
        url: "/images/seo/z1-concepts-kizhakkethala.webp",
        alt: "Z1 Concepts car wash in Kizhakkethala, Manjeri",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${oswald.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip bg-white font-sans text-black">
        <Analytics />
        <JsonLd data={localBusinessJsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-[max(1rem,env(safe-area-inset-top))] focus:left-4 focus:z-[100] focus:bg-z1-red focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="w-full max-w-full overflow-x-clip pt-[calc(3.5rem+env(safe-area-inset-top))] lg:pt-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
