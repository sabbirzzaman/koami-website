import type { Metadata, Viewport } from "next";
import { Caveat_Brush, Nunito } from "next/font/google";
import { copy } from "@/content/copy";
import { launch } from "@/content/launch";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const caveatBrush = Caveat_Brush({
  variable: "--font-caveat-brush",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://koami.app"),
  title: copy.meta.title,
  description: copy.meta.description,
  openGraph: {
    type: "website",
    siteName: copy.brand,
    title: copy.meta.title,
    description: copy.meta.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Safari on iPhone shows its own "Open in App Store" bar.
  ...(launch.appStoreId && { itunes: { appId: launch.appStoreId } }),
};

export const viewport: Viewport = {
  themeColor: "#eaf6ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${nunito.variable} ${caveatBrush.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
