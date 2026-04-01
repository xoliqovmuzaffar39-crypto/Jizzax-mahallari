import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jizzax Mahallalari | Axborot-Interaktiv Portal",
  description: "Jizzax shahridagi barcha mahallalar bo'yicha yagona axborot portali. Mahalla yettiligi, davlat muassasalari va investitsiya imkoniyatlari.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-50">{children}</body>
    </html>
  );
}
