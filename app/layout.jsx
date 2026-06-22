import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { salon } from "@/data/salon-data";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://maisonlevre.com"),
  title: salon.seo.title,
  description: salon.seo.description,
  keywords: salon.seo.keywords,
  openGraph: {
    title: salon.seo.title,
    description: salon.seo.description,
    type: "website",
    images: [{ url: salon.seo.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: salon.seo.title,
    description: salon.seo.description,
    images: [salon.seo.ogImage],
  },
  alternates: { canonical: "/" },
};

export const viewport = {
  themeColor: "#F4EFE9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
