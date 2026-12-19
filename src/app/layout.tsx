import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — Tools AI Ubah 1 Video Panjang Jadi Klip Tanpa Ribet`,
  description: siteConfig.description,
  icons: {
    icon: "/images/nexcoclipnobg.png",
    shortcut: "/images/nexcoclipnobg.png",
    apple: "/images/nexcoclip.png",
  },
  openGraph: {
    title: `${siteConfig.name} — Ubah 1 Video Panjang Jadi Klip Tanpa Ribet`,
    description: siteConfig.description,
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#F4F4F5] antialiased selection:bg-[#FF6B00]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
