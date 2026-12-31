import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

const mono = localFont({ src: "./fonts/MartianMono-Bold.ttf", weight: "700", variable: "--mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://soluctiontree.com"),
  title: "SoluctionTree: sites, sistemas e aplicativos",
  description: "Sites, sistemas web e aplicativos sob medida.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "SoluctionTree" },
};

export const viewport: Viewport = { themeColor: "#181A33" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}
