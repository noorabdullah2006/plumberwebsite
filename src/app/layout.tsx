import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aussie Rapid Plumbing | 24/7 Emergency Plumber Sydney",
  description: "Need an emergency plumber in Sydney? Aussie Rapid Plumbing offers 24/7 rapid response, blocked drain clearing, hot water system repairs, leak detection, and gas fitting. Upfront pricing, 100% compliant licenced master plumber team.",
  keywords: [
    "emergency plumber Sydney",
    "blocked drains Sydney",
    "hot water repairs Sydney",
    "leak detection Sydney",
    "local plumber Sydney",
    "24/7 plumbing repairs",
    "licensed plumber NSW"
  ],
  authors: [{ name: "Aussie Rapid Plumbing" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
