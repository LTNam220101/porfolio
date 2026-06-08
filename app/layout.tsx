import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import { SettingsProvider } from "@/components/SettingsContext";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Nam.LuongThai — Portfolio",
  description: "Software Engineer & Game Developer. Games and web tools, built end-to-end.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* next/font variables are applied on <body> so they win for the whole
          subtree over the fallback fonts declared in :root of globals.css */}
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
