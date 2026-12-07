import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import SiteLoader from "@/components/SiteLoader";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Precise Lift & Conveyors | Puddle Flange Manufacturer & Exporter India",
  description:
    "Manufacturer of Hot Dip Galvanized, SS 304 and SS 316 puddle flanges and vent pipes for water tanks, STPs, WTPs, fire tanks and infrastructure projects. All-India shipping, quote in 30 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} bg-[#FAF6F0] text-[#1C1B1F] antialiased`}>
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
        <SiteLoader />
      </body>
    </html>
  );
}
