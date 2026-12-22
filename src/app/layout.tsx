import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

// Tipografías de las demos originales de Muse (antes de Vercel):
// Sora para títulos, Manrope para texto.
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
});
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Muestras de páginas web para negocios locales",
  description:
    "Ejemplos de cómo se vería la página web de veterinarias y dentistas de Coyoacán y alrededores: servicios, horarios, ubicación y citas por WhatsApp.",
  // Las muestras se comparten solo por enlace directo, fuera de buscadores.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={`${manrope.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
