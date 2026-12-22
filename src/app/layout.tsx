import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Tipografías de las demos originales de Muse (antes de Vercel):
// Sora para títulos, Manrope para texto. Auto-hospedadas (woff2 variable,
// subsets latin y latin-ext) para que el build no dependa de red a
// Google Fonts: next/font/google fallaba en el preview de Vercel.
// Los .woff2 se decodifican en prebuild desde *.woff2.b64
// (scripts/decode-assets.mjs).
const manrope = localFont({
  src: [
    { path: "./fonts/manrope-latin.woff2", weight: "500 800" },
    { path: "./fonts/manrope-latin-ext.woff2", weight: "500 800" },
  ],
  variable: "--font-manrope",
  display: "swap",
});
const sora = localFont({
  src: [
    { path: "./fonts/sora-latin.woff2", weight: "600 800" },
    { path: "./fonts/sora-latin-ext.woff2", weight: "600 800" },
  ],
  variable: "--font-sora",
  display: "swap",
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
