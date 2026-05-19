import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rishabh Singh Rajput | Modern Software & AI Solutions for Business",
  description:
    "I help small businesses grow with custom websites, AI tools, and modern software. Premium digital solutions that drive real results.",
  openGraph: {
    title: "Rishabh Singh Rajput | Modern Software & AI Solutions",
    description:
      "Premium digital solutions for growing businesses. Websites, AI tools, dashboards, and custom software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
