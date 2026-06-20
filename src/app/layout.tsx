import type { Metadata } from "next";
import { DM_Serif_Display, Jost } from "next/font/google";

import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { rootMetadata } from "@/config/site";

import "./globals.scss";

const jost = Jost({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jost",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-dm-serif-display",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${dmSerifDisplay.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
