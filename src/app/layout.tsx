import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { BRAND } from "@/lib/whatsapp";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/cormorant-garamond-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-600-italic.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "./fonts/cormorant-garamond-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/plus-jakarta-sans-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = "https://giftsoflove.in";

export const viewport: Viewport = {
  themeColor: "#1F3D2B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Gifts of Love | Custom Office & Event Gifts by Apoorva (+91 8851923181)",
    template: "%s | Gifts of Love",
  },
  description:
    "Custom office and event gifting studio run by Apoorva. Order directly on WhatsApp (+91 8851923181) for custom diaries & pens, steel flask sets (LIC), printed t-shirts & caps (Eco Club, Ink & Lenses), and LED neon signs with free design previews before printing.",
  keywords: [
    "Gifts of Love",
    "custom corporate gifts India",
    "custom office diaries and pens",
    "custom steel flask and mug gift box",
    "custom printed office polo t-shirts",
    "custom LED neon name sign India",
    "order custom gifts on WhatsApp",
    "Apoorva Gifts of Love",
    "giftsoflove___",
  ],
  authors: [{ name: BRAND.founder }],
  creator: BRAND.name,
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BRAND.name,
    title: "Gifts of Love | Custom Office & Event Gifts by Apoorva",
    description:
      "100+ happy clients. Talk directly on WhatsApp (+91 8851923181), check your free design preview before printing, and get packing video & delivery tracking.",
    images: [
      {
        url: "/images/flask-mug-combo-lic.jpg",
        width: 1200,
        height: 900,
        alt: "Gifts of Love custom steel flask and mug gift boxes made for LIC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gifts of Love | Custom Office & Event Gifts",
    description:
      "Custom office diaries, steel flask sets, printed t-shirts & caps, and LED neon signs. Free design preview before printing.",
    images: ["/images/flask-mug-combo-lic.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND.name,
    description:
      "Custom office and event gifting studio run by Apoorva specializing in personalized office diaries, steel flask & mug gift boxes, printed t-shirts & caps, and LED neon signs.",
    url: SITE_URL,
    telephone: "+91-8851923181",
    founder: {
      "@type": "Person",
      name: BRAND.founder,
    },
    sameAs: [BRAND.instagramUrl, BRAND.youtubeUrl],
    areaServed: "IN",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-forest text-beige selection:bg-electric selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
