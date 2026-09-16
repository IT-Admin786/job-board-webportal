import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { AppQueryProvider } from "@/components/context";
import { SiteFooter, SiteHeader } from "@/components/layout";

import "./globals.css";
import "@/styles/global.scss";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HireScope",
  description: "Connecting candidates with employers who value great work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppQueryProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AppQueryProvider>
      </body>
    </html>
  );
}
