import type { ReactNode } from "react";

import "@/styles/globals.css";
import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";

import "@rainbow-me/rainbowkit/styles.css";
import { Providers } from "./providers";

const open_sans = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Flash Loan Platform - Aave V3 on Sepolia",
  applicationName: "Flash Loan Platform",
  description: "Execute instant, uncollateralized flash loans on Ethereum Sepolia testnet. Powered by Aave V3 protocol with 0.09% fees.",
  authors: { name: "Flash Loan Platform", url: "https://github.com" },
  icons: "favicon.ico",
  manifest: "site.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={open_sans.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
