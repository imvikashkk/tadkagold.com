import type { Metadata, Viewport } from "next";
import { Geist, Bebas_Neue } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tadka Gold — Coming Soon",
  description:
    "Tadka Gold is a new home for Originals, movies and web series in your language. Launching soon. A Zenz World product.",
  openGraph: {
    title: "Tadka Gold — Coming Soon",
    description: "Entertainment ka Golden Tadka. Originals, movies and web series — launching soon.",
    siteName: "Tadka Gold",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${bebas.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
