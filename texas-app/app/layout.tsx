import type { Metadata } from "next";
import { Alfa_Slab_One, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const slab = Alfa_Slab_One({
  variable: "--font-slab",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Texas Camba BBQ",
  description: "Ventas, compras e inventario de Texas Camba BBQ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${slab.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
