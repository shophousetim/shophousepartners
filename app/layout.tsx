import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shophousepartners.com"),
  title: "Shop House Media — Brand Partnerships",
  description:
    "Selective brand partnerships built around social commerce, creator influence, premium content, and measurable attention.",
  openGraph: {
    title: "Shop House Media — Brand Partnerships",
    description:
      "Put your brand in front of the people who move product.",
    url: "https://shophousepartners.com",
    siteName: "Shop House Media",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}
