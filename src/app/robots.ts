import type { MetadataRoute } from "next";

// Ninguna página del showcase debe aparecer en buscadores.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
