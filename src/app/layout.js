import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import LenisScroller from "@/components/LenisScroller";
import "./globals.css";
import { Copyright } from "lucide-react";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "GHF",
  description: "Giving Hope Foundation",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behaviour="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}>
      <body
        suppressHydrationWarning={true}
        className="min-h-full w-full flex flex-col">
        <LenisScroller>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LenisScroller>
      </body>
    </html>
  );
}
