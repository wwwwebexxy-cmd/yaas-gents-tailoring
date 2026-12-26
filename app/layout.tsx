import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import Preloader from "../components/Preloader";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { brand } from "../data/brand";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | Traditional Men's Tailoring in Dubai`,
    template: `%s | ${brand.name}`,
  },
  description: "Traditional men's tailoring, kanduras, perfumes and sandals in Dubai, UAE. Established in 2020.",
  icons: {
    icon: brand.logo,
    shortcut: brand.logo,
    apple: brand.logo,
  },
  keywords: ["YAAS Gents Tailoring", "Kandura", "Men's tailoring", "Dubai", "Perfumes", "Sandals"],
  openGraph: {
    title: brand.name,
    description: "Traditional men's tailoring in Dubai, UAE. Established in 2020.",
    siteName: brand.name,
    locale: "en_AE",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: brand.name,
  image: brand.logo,
  telephone: brand.phone,
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.address,
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: [brand.instagram, brand.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Preloader />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
