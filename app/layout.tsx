import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lunavale.com"),

  title: {
    default: "Luna Vale | Creator",
    template: "%s | Luna Vale",
  },

  description:
    "A private world beyond the feed. Stories, editorials, exclusive collections and more.",

  keywords: [
    "Luna Vale",
    "creator",
    "creator portfolio",
    "editorial",
    "exclusive content",
  ],

  openGraph: {
    title: "Luna Vale | Creator",
    description:
      "A private world beyond the feed.",
    type: "website",
    siteName: "Luna Vale",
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
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${serif.variable} ${sans.variable}`}>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}