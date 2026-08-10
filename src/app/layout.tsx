import type { Metadata } from "next";
import { Libre_Baskerville, Oswald, Special_Elite } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Header";
import "./globals.css";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const specialElite = Special_Elite({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Press Run — Letterpress Edition Reservations",
  description:
    "Reserve your copy number from limited letterpress poster editions. Pay to claim before the press run begins.",
  openGraph: {
    title: "Press Run",
    description: "Limited letterpress edition reservations",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${oswald.variable} ${specialElite.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-serif">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
