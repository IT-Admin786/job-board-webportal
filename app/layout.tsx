import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { SiteFooter, SiteHeader } from "@/components/layout";

import "./globals.css";
import "@/styles/global.scss";

import { AppProvider } from "@/components/context/app-provider";
import { Toaster } from "@/components/ui/sonner";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rolenaro",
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
        <AppProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AppProvider>
        <Toaster closeButton />
      </body>
    </html>
  );
}
