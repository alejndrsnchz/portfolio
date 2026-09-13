import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


export const metadata: Metadata = {
title: "Alejndr | Software Dev",
description: "The portfolio website of Alejndr, software developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import localFont from "next/font/local";

const iosevka = localFont({
  src: "./fonts/IosevkaNerdFontMono-Regular.ttf",
  variable: "--font-mono",
});
