import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";
import { MusicStarter } from "@/components/MusicControl";
import RotateGuard from "@/components/RotateGuard";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display-family",
  display: "swap",
});

const body = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body-family",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-christmas-within.pages.dev",
  ),
  title: {
    default: "The Christmas Within 2026",
    template: "%s · The Christmas Within",
  },
  description:
    "An interactive Christmas story in thirteen questions. Meet ECHO, HEARTH and HUSH, and discover your Christmas Soul.",
  applicationName: "The Christmas Within",
  keywords: ["Christmas", "quiz", "interactive story", "Christmas Soul", "2026"],
  openGraph: {
    title: "The Christmas Within 2026",
    description:
      "Thirteen questions. Three spirits. One Christmas Soul waiting inside you.",
    type: "website",
    locale: "th_TH",
    alternateLocale: "en_US",
    url: "/",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "The Christmas Within 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Christmas Within 2026",
    description:
      "Thirteen questions. Three spirits. One Christmas Soul waiting inside you.",
    images: ["/og/default.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "The Christmas Within",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <RotateGuard />
        <MusicStarter />
      </body>
    </html>
  );
}
