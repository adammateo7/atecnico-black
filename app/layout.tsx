import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A TÉCNICO | Arquitectura de Cristal & Aluminio — Costa Blanca",
  description:
    "Sistemas de aluminio minimalista, cortinas de cristal, pérgolas bioclimáticas y automatización premium para villas de lujo en la Costa Blanca.",
  keywords: [
    "aluminio",
    "cristal",
    "Costa Blanca",
    "Schüco",
    "villas de lujo",
    "cortinas de cristal",
    "pérgolas",
  ],
  openGraph: {
    title: "A TÉCNICO | Arquitectura de Cristal & Aluminio",
    description:
      "Precisión suiza. Visión mediterránea. Sistemas premium para la arquitectura de lujo.",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${inter.variable} h-full`}>
      <body className="min-h-full bg-[#050505] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
