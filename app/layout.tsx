import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CoachKit — Session Package Billing for Coaches",
  description:
    "The simplest way to sell session packages, get paid upfront, and track sessions for personal trainers, yoga instructors, and coaches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-stone-50 text-stone-900 antialiased font-sans">
        <Nav />
        {children}
      </body>
    </html>
  );
}
