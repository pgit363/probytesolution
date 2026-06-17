import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://probytesolution.in"),
  title: {
    default: "ProByte Solution — Software that ships",
    template: "%s | ProByte Solution",
  },
  description:
    "ProByte Solution is an AI-first software company building web, mobile and cloud applications at unreal speed. Creators of Tourkokan, a tourism discovery and booking platform.",
  keywords: [
    "ProByte Solution",
    "software company",
    "AI-first development",
    "web development",
    "mobile app development",
    "Next.js",
    "React Native",
    "Laravel",
    "Tourkokan",
  ],
  openGraph: {
    title: "ProByte Solution — Software that ships",
    description:
      "We design, build and ship web, mobile and cloud applications. Creators of Tourkokan.",
    url: "https://probytesolution.in",
    siteName: "ProByte Solution",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
