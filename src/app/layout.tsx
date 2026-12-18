import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { assetUrl } from "@/config/asset-manifest";
import { BRAND } from "@/config/brand";
import "./globals.css";

// Self-hosted (Fontsource, OFL-1.1) instead of next/font/google: Next 15's
// Google loader crashes the build when Google returns an extensionless
// font URL (vercel/next.js#99114), and a static build shouldn't need the
// network anyway. Same families, latin subset, weights and CSS variables.
const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  variable: "--font-sans",
});

const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
});

const roboto = localFont({
  src: [
    { path: "./fonts/roboto-latin-100-normal.woff2", weight: "100" },
    { path: "./fonts/roboto-latin-300-normal.woff2", weight: "300" },
    { path: "./fonts/roboto-latin-400-normal.woff2", weight: "400" },
  ],
  style: "normal",
  display: "swap",
  variable: "--font-accent",
});

export const metadata: Metadata = {
  // Title template lets child pages set just their own segment
  // (e.g. metadata.title = "Knowledge Gallery") and Next will resolve it
  // to "Knowledge Gallery | sci5th". `default` is used by pages that
  // don't override `metadata.title`.
  title: {
    default: BRAND.name,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: [...BRAND.keywords],
  authors: [{ name: BRAND.name }],
  icons: {
    icon: [
      { url: assetUrl(BRAND.icons.favicon), sizes: "any" },
      {
        url: assetUrl(BRAND.icons.faviconPng32),
        sizes: "32x32",
        type: "image/png",
      },
      { url: assetUrl(BRAND.icons.faviconSvg), type: "image/svg+xml" },
    ],
    apple: {
      url: assetUrl(BRAND.icons.appleTouch),
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetBrainsMono.variable} ${roboto.variable}`}
    >
      <body className="bg-ink-700 font-sans text-text-100 antialiased">
        {children}
      </body>
    </html>
  );
}
