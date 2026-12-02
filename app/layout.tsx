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
  metadataBase: new URL(
    "https://civilian-59v7h2mgd-aliindo.vercel.app"
  ),
  title: "CIVILIAN | Private Communication",
  description:
    "A private space for your people. Chat, connect and collaborate.",
  openGraph: {
    title: "CIVILIAN | Private Communication",
    description: "A private space for your people.",
    siteName: "CIVILIAN",
    images: ["/opengraph-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CIVILIAN | Private Communication",
    description: "A private space for your people.",
    images: ["/opengraph-image.png"],
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
