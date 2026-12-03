import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteContent } from "@/content/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import { isPreviewEnvironment, SITE_ORIGIN } from "@/lib/seo";
import "./globals.css";

const clashDisplay = localFont({
  src: [
    { path: "./fonts/clash-display-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/clash-display-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/clash-display-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/clash-display-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-display",
  display: "swap",
});

const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  keywords: [
    "Perfection Auto Care",
    "PAC Islamabad",
    "PPF Islamabad",
    "Paint Protection Film Islamabad",
    "Ceramic Coating Islamabad",
    "Car Detailing I-10/3",
    "Color Wraps Islamabad",
    "Window Tinting Islamabad",
  ],
  robots: isPreviewEnvironment
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04060d" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

// Pre-paint theme script: avoids flash on load and respects localStorage or prefers-color-scheme
const themeInitScript = `(function(){try{var k='pac-theme';var s=localStorage.getItem(k);var r='dark';if(s==='light'||s==='dark'){r=s;}else{r=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',r);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${clashDisplay.variable} ${satoshi.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
