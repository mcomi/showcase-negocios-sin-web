// Datos de los 10 negocios de la primera tanda del piloto de negocios sin web.
// Única fuente: ~/workspace/user/files/piloto-negocios-sin-web/targets-piloto-2026-12-03.csv
// (datos publicados en Google al 3 de diciembre de 2026).
//
// Reglas aplicadas:
// - Solo datos reales del CSV. Nada de precios, promociones, testimonios ni
//   servicios específicos del negocio.
// - Los servicios listados son genéricos del giro y se marcan como ejemplos.
// - Dental Clinic no publica horarios en Google: hours es null y la página
//   lo dice así, sin inventar horarios.
// - Dirección de K'nitos & Cia limpiada: el CSV trae "04420, Av. Sta. Ana 320,
//   Coyoacán, CDMX, CP 04420" (CP antepuesto); se dejó "Av. Sta. Ana 320,
//   Coyoacán, CDMX, CP 04420".
// - Dirección de Dente: el CSV trae "Grupo Médico Byo, Av. Coyoacán 733...";
//   se presenta como "Av. Coyoacán 733, Benito Juárez, CDMX, CP 03100
//   (Grupo Médico Byo)".
// - El otro "Dental Clinic" del CSV (Av. Cafetales 1712, tel. 55 3711 2944)
//   NO es de la tanda y no está en esta lista.

export type Category = "veterinaria" | "dentista";

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface Interval {
  /** Minutos desde medianoche, hora local (America/Mexico_City). */
  open: number;
  close: number;
}

export type WeekHours = Record<DayKey, Interval[]>;

export interface Business {
  slug: string;
  name: string;
  category: Category;
  /** Frase descriptiva neutra del giro (no es un eslogan del negocio). */
  tagline: string;
  address: string;
  locality: string;
  phoneDisplay: string;
  /** Dígitos para wa.me / tel: (código país 52 + 10 dígitos). */
  phoneDigits: string;
  /** null = el negocio no publica horarios en Google. */
  hours: WeekHours | null;
  rating: number | null;
  reviews: number | null;
  facebook?: string;
  instagram?: string;
  lat: number;
  lng: number;
}

export const DAY_LABELS: Record<DayKey, string> = {
  monday: "Lunes",
  tuesday: "Martes",
  wednesday: "Miércoles",
  thursday: "Jueves",
  friday: "Viernes",
  saturday: "Sábado",
  sunday: "Domingo",
};

export const DAY_ORDER: DayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const LUN_SAB_10_19: WeekHours = {
  monday: [{ open: 600, close: 1140 }],
  tuesday: [{ open: 600, close: 1140 }],
  wednesday: [{ open: 600, close: 1140 }],
  thursday: [{ open: 600, close: 1140 }],
  friday: [{ open: 600, close: 1140 }],
  saturday: [{ open: 600, close: 1140 }],
  sunday: [],
};

export const BUSINESSES: Business[] = [
  {
    slug: "veterinaria-fara",
    name: "Veterinaria Fara",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Mixtecas 45, Coyoacán, CDMX, CP 04300",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 7095 0806",
    phoneDigits: "525570950806",
    hours: LUN_SAB_10_19,
    rating: 5.0,
    reviews: 1,
    facebook: "https://www.facebook.com/557036444366210",
    lat: 19.32582088,
    lng: -99.15514185,
  },
  {
    slug: "clinica-dental-avante",
    name: "Clínica Dental Avante",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Rtno. 57 1, Coyoacán, CDMX, CP 04460",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5678 5167",
    phoneDigits: "525556785167",
    hours: {
      monday: [{ open: 660, close: 1200 }],
      tuesday: [{ open: 660, close: 1200 }],
      wednesday: [{ open: 660, close: 1200 }],
      thursday: [{ open: 900, close: 1200 }],
      friday: [{ open: 660, close: 1200 }],
      saturday: [{ open: 660, close: 960 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 6,
    facebook: "https://www.facebook.com/dentistaavante/",
    lat: 19.32520648,
    lng: -99.13034641,
  },
  {
    slug: "pets-home",
    name: "Clínica Veterinaria Pets Home",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Fuentes Brotantes 26-Loc A-1, Benito Juárez, CDMX, CP 03570",
    locality: "Benito Juárez",
    phoneDisplay: "+52 55 1327 6736",
    phoneDigits: "525513276736",
    hours: {
      monday: [{ open: 600, close: 1200 }],
      tuesday: [{ open: 600, close: 1200 }],
      wednesday: [{ open: 600, close: 1200 }],
      thursday: [{ open: 600, close: 1200 }],
      friday: [{ open: 600, close: 1200 }],
      saturday: [{ open: 600, close: 1200 }],
      sunday: [{ open: 600, close: 1200 }],
    },
    rating: 5.0,
    reviews: 23,
    facebook: "https://www.facebook.com/241672595889396",
    instagram: "https://www.instagram.com/clinicaveterinariapetshome",
    lat: 19.36688675,
    lng: -99.13922785,
  },
  {
    slug: "knitos-cia",
    name: "Veterinaria K'nitos & Cia",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Av. Sta. Ana 320, Coyoacán, CDMX, CP 04420",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5607 3884",
    phoneDigits: "525556073884",
    hours: {
      monday: [{ open: 660, close: 1170 }],
      tuesday: [{ open: 660, close: 1170 }],
      wednesday: [{ open: 660, close: 1170 }],
      thursday: [{ open: 660, close: 1170 }],
      friday: [{ open: 660, close: 1170 }],
      saturday: [{ open: 660, close: 1170 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 5,
    facebook: "https://www.facebook.com/188999487845042",
    lat: 19.32941115,
    lng: -99.1240853,
  },
  {
    slug: "esparza-veterinaria",
    name: "Esparza Veterinaria",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "C. Elena 140, Benito Juárez, CDMX, CP 03500",
    locality: "Benito Juárez",
    phoneDisplay: "+52 55 4906 7992",
    phoneDigits: "525549067992",
    hours: {
      monday: [{ open: 600, close: 1140 }],
      tuesday: [{ open: 600, close: 1140 }],
      wednesday: [{ open: 600, close: 1140 }],
      thursday: [{ open: 600, close: 1140 }],
      friday: [{ open: 600, close: 1140 }],
      saturday: [{ open: 600, close: 900 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 1,
    facebook: "https://www.facebook.com/424923157546735",
    lat: 19.37943965,
    lng: -99.13767344,
  },
  {
    slug: "the-dog-and-the-cat",
    name: "Veterinaria The Dog and The Cat",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Isabel La Católica 931, Benito Juárez, CDMX, CP 03410",
    locality: "Benito Juárez",
    phoneDisplay: "+52 55 1333 8644",
    phoneDigits: "525513338644",
    hours: {
      monday: [{ open: 660, close: 1110 }],
      tuesday: [{ open: 660, close: 1110 }],
      wednesday: [{ open: 660, close: 1110 }],
      thursday: [{ open: 660, close: 1110 }],
      friday: [{ open: 660, close: 1110 }],
      saturday: [{ open: 660, close: 1020 }],
      sunday: [],
    },
    rating: 3.9,
    reviews: 35,
    facebook: "https://www.facebook.com/476302375749604",
    lat: 19.38896982,
    lng: -99.14239856,
  },
  {
    slug: "kokoa",
    name: "Clínica Dental kököa",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Calz. de Tlalpan 1230, Benito Juárez, CDMX, CP 03550",
    locality: "Benito Juárez",
    phoneDisplay: "+52 55 3483 2172",
    phoneDigits: "525534832172",
    hours: {
      monday: [{ open: 540, close: 1200 }],
      tuesday: [{ open: 540, close: 1200 }],
      wednesday: [{ open: 540, close: 1200 }],
      thursday: [{ open: 540, close: 1200 }],
      friday: [{ open: 540, close: 1200 }],
      saturday: [{ open: 540, close: 960 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 12,
    facebook: "https://www.facebook.com/599749973460277",
    lat: 19.37337079,
    lng: -99.14081687,
  },
  {
    slug: "dental-clinic",
    name: "Dental Clinic",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Av. División del Nte. 3345, Coyoacán, CDMX, CP 04620",
    locality: "Coyoacán",
    phoneDisplay: "+52 56 1110 2822",
    phoneDigits: "525611102822",
    // Sin horarios publicados en Google: no se inventa ninguno.
    hours: null,
    rating: 5.0,
    reviews: 3,
    facebook: "https://www.facebook.com/1166496746770534",
    lat: 19.32383645,
    lng: -99.13962714,
  },
  {
    slug: "dente",
    name: "Clínica Dental Dente",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Av. Coyoacán 733, Benito Juárez, CDMX, CP 03100 (Grupo Médico Byo)",
    locality: "Benito Juárez",
    phoneDisplay: "+52 55 4010 7294",
    phoneDigits: "525540107294",
    hours: {
      monday: [{ open: 540, close: 1200 }],
      tuesday: [{ open: 540, close: 1200 }],
      wednesday: [{ open: 540, close: 1200 }],
      thursday: [{ open: 540, close: 1200 }],
      friday: [{ open: 540, close: 1200 }],
      saturday: [{ open: 480, close: 900 }],
      sunday: [],
    },
    rating: 4.5,
    reviews: 25,
    facebook: "https://www.facebook.com/Dente",
    instagram: "https://www.instagram.com/dente_clinica_dental",
    lat: 19.38602561,
    lng: -99.16763744,
  },
  {
    slug: "brackets-dentales",
    name: "Brackets Dentales",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Jorge Enciso 1751, Iztapalapa, CDMX, CP 09060",
    locality: "Iztapalapa",
    phoneDisplay: "+52 55 4922 6723",
    phoneDigits: "525549226723",
    hours: {
      monday: [{ open: 690, close: 1110 }],
      tuesday: [{ open: 690, close: 1110 }],
      wednesday: [{ open: 690, close: 1110 }],
      thursday: [{ open: 690, close: 1110 }],
      friday: [{ open: 690, close: 1110 }],
      saturday: [{ open: 660, close: 960 }],
      sunday: [],
    },
    rating: 4.4,
    reviews: 20,
    facebook: "https://www.facebook.com/1651454888424113",
    lat: 19.35876562,
    lng: -99.11359675,
  },
];

export function getBusiness(slug: string): Business | undefined {
  return BUSINESSES.find((b) => b.slug === slug);
}

/** Servicios genéricos del giro. Se muestran como ejemplos, no son del negocio. */
export function exampleServices(category: Category): string[] {
  if (category === "veterinaria") {
    return ["Consulta general", "Vacunación", "Estética y baño"];
  }
  return ["Limpieza dental", "Ortodoncia", "Blanqueamiento dental"];
}

export function whatsappUrl(b: Business): string {
  const text =
    b.category === "veterinaria"
      ? "Hola, quiero agendar una cita para mi mascota."
      : "Hola, quiero agendar una cita.";
  return `https://wa.me/${b.phoneDigits}?text=${encodeURIComponent(text)}`;
}

export function mapsUrl(b: Business): string {
  return `https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}`;
}

export function categoryLabel(category: Category): string {
  return category === "veterinaria" ? "Veterinaria" : "Clínica dental";
}
