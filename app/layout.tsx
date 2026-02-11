import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Kartik Bhamare | Software Engineer",
  description:
    "Software Engineer building AI-powered B2B SaaS products. Full-stack developer at MediCodio AI. IIIT Dharwad.",
  openGraph: {
    title: "Kartik Bhamare | Software Engineer",
    description:
      "Software Engineer building AI-powered products. Full-stack, React, Node.js, AI/LLM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
