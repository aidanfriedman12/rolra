import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Rolra — AI-Powered Interview Practice",
  description:
    "Master your next interview with AI roleplay. Practice with realistic scenarios, get instant feedback, and land your dream role.",
  metadataBase: new URL("https://tryrolra.com"),
  openGraph: {
    title: "Rolra — AI-Powered Interview Practice",
    description:
      "Master your next interview with AI roleplay. Practice with realistic scenarios, get instant feedback, and land your dream role.",
    url: "https://tryrolra.com",
    siteName: "Rolra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rolra — AI-Powered Interview Practice",
    description:
      "Master your next interview with AI roleplay. Practice with realistic scenarios, get instant feedback, and land your dream role.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${inter.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
