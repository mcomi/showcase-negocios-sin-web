import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muestras de páginas web para negocios locales",
  description:
    "Ejemplos de cómo se vería la página web de veterinarias y dentistas de Coyoacán y alrededores: servicios, horarios, ubicación y citas por WhatsApp.",
  // Páginas de muestra privadas: fuera de buscadores.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
