import type { Metadata, Viewport } from "next";
import { AnalyticsPixels } from "@/components/AnalyticsPixels";
import { uaContent } from "@/content";
import "./globals.css";

export const metadata: Metadata = {
  title: uaContent.metadata.title,
  description: uaContent.metadata.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  alternates: {
    canonical: uaContent.metadata.canonicalPath
  },
  openGraph: {
    title: uaContent.metadata.title,
    description: uaContent.metadata.description,
    url: uaContent.metadata.canonicalPath,
    siteName: "Katty’s Language Journey",
    locale: uaContent.metadata.openGraphLocale,
    type: "website"
  },
  robots: {
    index: uaContent.isPublic,
    follow: uaContent.isPublic
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffaf4"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={uaContent.metadata.htmlLang}>
      <body>
        <AnalyticsPixels />
        {children}
      </body>
    </html>
  );
}
