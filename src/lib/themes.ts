// Sistema de temas de las 25 demos: claro u oscuro asignado por negocio,
// no por el sistema operativo del visitante. Mismos componentes en ambos.
//
// Criterio:
// - Dentistas (11): siempre claro con acento azul. En salud dental el
//   fondo claro comunica limpieza, higiene y confianza; el oscuro se
//   lee como bar/spa y baja la conversión a cita.
// - Veterinarias (14): alternan. Claro cálido (verde suave) para
//   clínicas de barrio/familiares, donde manda la cercanía. Oscuro
//   premium (verde profundo, acento menta) para hospitales, centros y
//   clínicas con perfil 24 h/especializado, donde manda la autoridad
//   técnica. K'nitos & Cia va en oscuro porque su demo original de
//   Muse ya era la variante oscura.

export type DemoTheme = "light" | "dark";

const DARK_SLUGS = new Set([
  // Veterinarias oscuro premium
  "knitos-cia", // su demo original ya era oscura
  "clinica-para-mascotas-svi", // "Servicio Veterinario Integral": perfil técnico
  "hospital-veterinario-del-sur", // hospital: autoridad/urgencias
  "cecuvet", // centro especializado (siglas, perfil clínico)
  "capital-vet-center", // "Center": marca tipo cadena/premium
  "campestre-veterinaria", // clínica campestre: verde profundo le queda al nombre
]);

export function demoTheme(slug: string): DemoTheme {
  return DARK_SLUGS.has(slug) ? "dark" : "light";
}
