import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { SiteHeader } from "@/app/_components/site-header";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Football Ticket Marketplace",
  description: "Campus-scoped college football ticket marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
