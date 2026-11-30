import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";
import SizeGuideModal from "@/components/SizeGuideModal";
import RegisterSW from "@/components/RegisterSW";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a58ca",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://the-real-shoes.vercel.app"),
  title: "The Real Shoes | Premium Sneakers by Aryan Shah",
  description: "Official store for The Real Shoes. Step Into Your Reality with the ultimate luxury shoe shopping platform founded and owned by Aryan Shah.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/images/icon-192.png",
    apple: "/images/icon-180.png"
  },
  appleWebApp: {
    capable: true,
    title: "THE REAL",
    statusBarStyle: "black-translucent"
  },
  keywords: [
    "The Real Shoes",
    "the real shoes",
    "The Real Shoes website",
    "The Real Shoes store",
    "the-real-shoes",
    "THE REAL",
    "Aryan Shah",
    "Premium Sneakers",
    "Premium Footwear"
  ],
  openGraph: {
    title: "The Real Shoes | Premium Sneakers by Aryan Shah",
    description: "Official store for The Real Shoes. Step Into Your Reality with the ultimate luxury shoe shopping platform founded and owned by Aryan Shah.",
    url: "https://the-real-shoes.vercel.app",
    siteName: "The Real Shoes",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "-QJyVi0ps1sLROMERyDyzHcxuXPLmqAa1ZZjiiuX66Y",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://the-real-shoes.vercel.app/#website",
      "url": "https://the-real-shoes.vercel.app",
      "name": "The Real Shoes",
      "alternateName": ["the real shoes", "The Real Shoes Store", "The Real Shoes Website", "the-real-shoes"],
      "description": "Step Into Your Reality. Premium Sneakers Store founded by Aryan Shah."
    },
    {
      "@type": "Organization",
      "@id": "https://the-real-shoes.vercel.app/#organization",
      "name": "The Real Shoes",
      "url": "https://the-real-shoes.vercel.app",
      "founder": {
        "@type": "Person",
        "name": "Aryan Shah"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6355124717640505"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-premium-black text-premium-light font-sans selection:bg-royal-blue selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <RegisterSW />
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <QuickViewModal />
          <SizeGuideModal />
          <main className="flex-grow flex flex-col relative z-10">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
