import type { MetadataRoute } from "next";

// Ninguna página del showcase debe aparecer en buscadores: las demos se
// comparten solo por enlace directo y el home no lista ninguna.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
