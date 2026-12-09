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
  alternates: {
    canonical: SITE_URL,
  },
  title: {
    default:
      "Gifts of Love | Corporate Gifting India — Custom Diaries, Flasks & Gift Hampers",
    template: "%s | Gifts of Love",
  },
  description:
    "Trusted corporate and custom gifting company in India run by Apoorva. Custom logo office diaries, steel flask sets (LIC, CA Venkatesh & Co., FMG), Diwali hampers, MDF cutouts & dream catcher stands, acrylic LED nameplates, resin art, neon signs, keychains, and team polos with free design previews.",
  keywords: [
    "corporate gifting India",
    "corporate gifting company in Delhi",
    "bulk personalized corporate gifts",
    "customized corporate gifts for employees",
    "corporate gift hampers for clients",
    "branded office diaries and pen gift sets",
    "custom name steel bottles bulk order",
    "laser engraved wooden portrait award plaques",
    "MDF cutouts and dream catcher MDF stand",
    "acrylic LED home nameplate India",
    "handmade resin pooja thali and geode art",
    "custom LED neon signs and shop boards",
    "personalized keychains and leatherette wallets",
    "Gifts of Love Apoorva",
    "giftsoflove___",
  ],
  authors: [{ name: BRAND.founder }],
  creator: BRAND.name,
  publisher: BRAND.name,
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BRAND.name,
    title:
      "Gifts of Love | Corporate Gifting & Custom Office Gift Sets Across India",
    description:
      "500+ corporate & event customers. Order custom office diaries, steel flask sets, Diwali hampers, keychains, and team polos directly on WhatsApp (+91 8851923181) with free design preview before printing.",
    images: [
      {
        url: "/images/hamper-executive-appreciation.jpg",
        width: 1200,
        height: 900,
        alt: "Gifts of Love corporate appreciation gift hamper box with diary, tumbler, and pen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gifts of Love | Corporate Gifting & Custom Office Gifts India",
    description:
      "Custom corporate gift hampers, logo diaries, steel flask combos, keychains & team uniforms. Free design preview before printing.",
    images: ["/images/hamper-executive-appreciation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      "Corporate gifting studio in India run by Apoorva specializing in custom logo office diaries, employee welcome kits, steel flask & mug gift boxes, festive corporate hampers, personalized keychains, and branded team apparel.",
    url: SITE_URL,
    image: `${SITE_URL}/images/logo.jpg`,
    telephone: "+91-8851923181",
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: BRAND.founder,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8851923181",
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [BRAND.instagramUrl, BRAND.youtubeUrl],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "DL",
      addressCountry: "IN",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Corporate & Custom Gifting Catalog",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Corporate Diaries, Pens & Steel Flask Gift Sets",
        },
        {
          "@type": "OfferCatalog",
          name: "Executive, Diwali & Client Appreciation Gift Hampers",
        },
        {
          "@type": "OfferCatalog",
          name: "MDF Cutouts, Dream Catcher Stands, Acrylic LED Nameplates, Resin & Neon Signs",
        },
        {
          "@type": "OfferCatalog",
          name: "Custom Keychains, Wallets, Passport & Eyewear Covers",
        },
        {
          "@type": "OfferCatalog",
          name: "Custom Branded Team Polo T-Shirts & Boutique Pouches",
        },
        {
          "@type": "OfferCatalog",
          name: "Wedding, Couple & Kids Personalized Gifts",
        },
      ],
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
