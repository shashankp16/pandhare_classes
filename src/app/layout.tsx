import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pandhare Classes — 35 Years of Academic Excellence in Yeola",
  description: "Premium coaching institute for Science and Mathematics. 35 years of transforming students in 8th, 9th, and 10th standard. Located in Yeola, Maharashtra.",
  keywords: "Pandhare Classes, Yeola, coaching, tuition, Science, Mathematics, 8th standard, 9th standard, 10th standard, SSC, board exam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col noise-overlay">{children}</body>
    </html>
  );
}
