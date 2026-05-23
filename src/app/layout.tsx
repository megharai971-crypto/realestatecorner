import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { StickyConsultation } from "@/components/layout/StickyConsultation";
import { companyInfo } from "@/data/properties";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: `${companyInfo.name} | Premium Real Estate in Guwahati`,
    template: `%s | ${companyInfo.name}`,
  },
  description:
    "THE REAL ESTATE CORNER — Guwahati's premier luxury real estate agency. Buy, sell, rent properties, commercial spaces, and expert consulting in Assam.",
  keywords: [
    "real estate Guwahati",
    "property Guwahati",
    "luxury homes Assam",
    "commercial property Guwahati",
    "THE REAL ESTATE CORNER",
  ],
  authors: [{ name: companyInfo.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://therealestatecorner.in",
    siteName: companyInfo.name,
    title: `${companyInfo.name} | Premium Real Estate in Guwahati`,
    description:
      "Luxury homes, commercial spaces, rentals, and investments in Guwahati, Assam.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "THE REAL ESTATE CORNER - Luxury Properties in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyInfo.name} | Premium Real Estate in Guwahati`,
    description:
      "Luxury homes, commercial spaces, rentals, and investments in Guwahati, Assam.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: companyInfo.name,
  description:
    "Premier real estate agency in Guwahati offering luxury homes, commercial spaces, rentals, and property management.",
  url: "https://therealestatecorner.in",
  telephone: companyInfo.phone,
  email: companyInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Oppo Sunvally Hospital, House No. 5, Purbanchal Path, Bormotoria",
    addressLocality: "Guwahati",
    addressRegion: "Assam",
    postalCode: "781006",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 26.1445,
    longitude: 91.7898,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  areaServed: {
    "@type": "City",
    name: "Guwahati",
  },
  priceRange: "₹₹₹",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LoadingScreen />
          <ScrollProgress />
          <CursorGlow />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <StickyConsultation />
        </ThemeProvider>
      </body>
    </html>
  );
}
