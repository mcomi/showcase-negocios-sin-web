// Datos de los negocios del piloto de negocios sin web.
// Tanda 1 (los primeros 10 de la lista; la tanda 2 está al final del arreglo):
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
  // ---------------------------------------------------------------------------
  // Tanda 2 — Coyoacán (22 de diciembre de 2026).
  // Fuente: ficha pública de cada negocio en Google Maps, consultada el 22 dic
  // 2026 (dirección, horario, teléfono, coordenadas, calificación y redes que
  // la ficha enlaza). Mismas reglas que la tanda 1: nada inventado.
  // Notas de limpieza:
  // - Más Sonrisas: la ficha trae "San Emeterio esquina santa Ursula San Emerio,
  //   Av. Sta. Úrsula..."; se presenta como "Av. Sta. Úrsula esq. San Emeterio".
  // - Mikan: la ficha no publica número exterior ("San Guillermo").
  // - CECUVET: la ficha marca el martes como "Abierto 24 horas" y el resto de
  //   días entre semana 10:00–19:00; se respeta tal cual.
  // - Instagram/Facebook: se quitaron parámetros de rastreo de las URLs.
  // ---------------------------------------------------------------------------
  {
    slug: "clinica-para-mascotas-svi",
    name: "Clínica para Mascotas Servicio Veterinario Integral",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Coyamel 122, 35C, Pedregal de Santo Domingo, Coyoacán, CDMX, CP 04369",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 2891 4612",
    phoneDigits: "525528914612",
    hours: {
      monday: [{ open: 570, close: 1170 }],
      tuesday: [{ open: 570, close: 1170 }],
      wednesday: [{ open: 570, close: 1170 }],
      thursday: [{ open: 570, close: 1170 }],
      friday: [{ open: 570, close: 1170 }],
      saturday: [{ open: 570, close: 990 }],
      sunday: [{ open: 510, close: 840 }],
    },
    rating: 4.6,
    reviews: 849,
    lat: 19.334556,
    lng: -99.168183,
  },
  {
    slug: "hospital-veterinario-del-sur",
    name: "Hospital Veterinario del Sur",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Eje Vial 3 Oriente (Armada de México) 288, Culhuacán CTM V, Coyoacán, CDMX, CP 04440",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5695 6987",
    phoneDigits: "525556956987",
    hours: {
      monday: [{ open: 600, close: 900 }],
      tuesday: [{ open: 600, close: 900 }],
      wednesday: [{ open: 600, close: 900 }],
      thursday: [{ open: 600, close: 900 }],
      friday: [{ open: 600, close: 900 }],
      saturday: [{ open: 600, close: 900 }],
      sunday: [],
    },
    rating: 4.7,
    reviews: 215,
    lat: 19.3292755,
    lng: -99.1137318,
  },
  {
    slug: "mikan",
    name: "Clínica Veterinaria Mikan",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "San Guillermo, Pedregal de Santa Úrsula, Coyoacán, CDMX, CP 04600",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 8594 5692",
    phoneDigits: "525585945692",
    hours: {
      monday: [{ open: 600, close: 1080 }],
      tuesday: [{ open: 600, close: 1080 }],
      wednesday: [{ open: 600, close: 1080 }],
      thursday: [{ open: 600, close: 1080 }],
      friday: [{ open: 600, close: 1080 }],
      saturday: [{ open: 540, close: 960 }],
      sunday: [{ open: 600, close: 1020 }],
    },
    rating: 4.9,
    reviews: 164,
    instagram: "https://www.instagram.com/clinica_veterinaria_mikan",
    lat: 19.3095002,
    lng: -99.1632038,
  },
  {
    slug: "cecuvet",
    name: "CECUVET",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Candelaria Pérez 133, Culhuacán CTM VIII, Coyoacán, CDMX, CP 04909",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5632 3675",
    phoneDigits: "525556323675",
    hours: {
      monday: [{ open: 600, close: 1140 }],
      // La ficha marca el martes como "Abierto 24 horas".
      tuesday: [{ open: 0, close: 1440 }],
      wednesday: [{ open: 600, close: 1140 }],
      thursday: [{ open: 600, close: 1140 }],
      friday: [{ open: 600, close: 1140 }],
      saturday: [{ open: 600, close: 1080 }],
      sunday: [{ open: 600, close: 960 }],
    },
    rating: 4.5,
    reviews: 147,
    lat: 19.3139851,
    lng: -99.1014144,
  },
  {
    slug: "capital-vet-center",
    name: "Capital Vet Center Taxqueña",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Cerro Macuiltepec 301, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 7653 0548",
    phoneDigits: "525576530548",
    hours: {
      monday: [{ open: 600, close: 1140 }],
      tuesday: [{ open: 600, close: 1140 }],
      wednesday: [{ open: 600, close: 1140 }],
      thursday: [{ open: 600, close: 1140 }],
      friday: [{ open: 600, close: 1140 }],
      saturday: [{ open: 600, close: 1140 }],
      sunday: [{ open: 600, close: 1140 }],
    },
    rating: 4.5,
    reviews: 146,
    lat: 19.3449037,
    lng: -99.1343953,
  },
  {
    slug: "zoolandia",
    name: "Zoolandia",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Cerro San Antonio 10, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 8751 7178",
    phoneDigits: "525587517178",
    hours: {
      monday: [{ open: 630, close: 1080 }],
      tuesday: [{ open: 630, close: 1080 }],
      wednesday: [{ open: 630, close: 1080 }],
      thursday: [{ open: 630, close: 1080 }],
      friday: [{ open: 630, close: 1080 }],
      saturday: [{ open: 630, close: 960 }],
      sunday: [],
    },
    rating: 4.7,
    reviews: 136,
    lat: 19.3399385,
    lng: -99.1425488,
  },
  {
    slug: "bicu",
    name: "Centro Veterinario Bi Cu",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Londres 63, Del Carmen, Coyoacán, CDMX, CP 04100",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 2333 9639",
    phoneDigits: "525523339639",
    hours: {
      monday: [{ open: 540, close: 1140 }],
      tuesday: [{ open: 540, close: 1140 }],
      wednesday: [{ open: 540, close: 1140 }],
      thursday: [{ open: 540, close: 1140 }],
      friday: [{ open: 540, close: 1140 }],
      saturday: [{ open: 540, close: 1020 }],
      sunday: [{ open: 540, close: 1020 }],
    },
    rating: 4.5,
    reviews: 77,
    lat: 19.3565297,
    lng: -99.1552966,
  },
  {
    slug: "campestre-veterinaria",
    name: "Campestre Clínica Veterinaria",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Cerro del Teponaxtle 150B, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5549 9589",
    phoneDigits: "525555499589",
    hours: {
      monday: [{ open: 570, close: 900 }],
      tuesday: [{ open: 570, close: 900 }],
      wednesday: [{ open: 570, close: 900 }],
      thursday: [{ open: 570, close: 900 }],
      friday: [{ open: 570, close: 900 }],
      saturday: [{ open: 570, close: 900 }],
      sunday: [],
    },
    rating: 4.9,
    reviews: 45,
    lat: 19.3392746,
    lng: -99.137586,
  },
  {
    slug: "rocapek",
    name: "RocaPek Veterinaria",
    category: "veterinaria",
    tagline: "Cuidado y salud para tu mascota",
    address: "Cerro Libertad 306, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 5549 5918",
    phoneDigits: "525555495918",
    hours: {
      monday: [{ open: 600, close: 1080 }],
      tuesday: [{ open: 600, close: 1080 }],
      wednesday: [{ open: 600, close: 1080 }],
      thursday: [{ open: 600, close: 1080 }],
      friday: [{ open: 600, close: 1080 }],
      saturday: [{ open: 600, close: 1080 }],
      sunday: [],
    },
    rating: 4.8,
    reviews: 41,
    facebook: "https://www.facebook.com/RocapekVeterinaria/",
    lat: 19.3449737,
    lng: -99.1346718,
  },
  {
    slug: "edental",
    name: "Edental",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Calz. de Tlalpan 2132, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 2250 7826",
    phoneDigits: "525522507826",
    hours: {
      monday: [{ open: 660, close: 1140 }],
      tuesday: [{ open: 660, close: 1140 }],
      wednesday: [{ open: 660, close: 1140 }],
      thursday: [{ open: 660, close: 1140 }],
      friday: [{ open: 660, close: 1140 }],
      saturday: [{ open: 660, close: 1080 }],
      sunday: [],
    },
    rating: 4.9,
    reviews: 82,
    facebook: "https://www.facebook.com/edentaltx/",
    lat: 19.3411473,
    lng: -99.1431805,
  },
  {
    slug: "mas-sonrisas",
    name: "Consultorio Dental Más Sonrisas",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Av. Sta. Úrsula esq. San Emeterio, Pedregal de Santa Úrsula, Coyoacán, CDMX, CP 04600",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 7503 0201",
    phoneDigits: "525575030201",
    hours: {
      monday: [{ open: 660, close: 1140 }],
      tuesday: [{ open: 660, close: 1140 }],
      wednesday: [{ open: 660, close: 1140 }],
      thursday: [{ open: 660, close: 1140 }],
      friday: [{ open: 660, close: 1140 }],
      saturday: [{ open: 660, close: 960 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 44,
    lat: 19.3097477,
    lng: -99.1550132,
  },
  {
    slug: "godent",
    name: "GODENT Grupo Odontológico Especializado",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Calz. Taxqueña 1285 (Plaza El Álamo), Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 7976 6146",
    phoneDigits: "525579766146",
    hours: {
      monday: [{ open: 540, close: 1140 }],
      tuesday: [{ open: 540, close: 1140 }],
      wednesday: [{ open: 540, close: 1140 }],
      thursday: [{ open: 540, close: 1140 }],
      friday: [{ open: 540, close: 1140 }],
      saturday: [{ open: 540, close: 900 }],
      sunday: [],
    },
    rating: 4.7,
    reviews: 40,
    facebook: "https://www.facebook.com/godent.odontologico",
    lat: 19.3413712,
    lng: -99.1412764,
  },
  {
    slug: "odint",
    name: "Consultorio Dental Odint",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Arturo Ibáñez 2, Coyoacán, CDMX, CP 04020",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 3734 0513",
    phoneDigits: "525537340513",
    hours: {
      monday: [{ open: 540, close: 1200 }],
      tuesday: [{ open: 540, close: 1200 }],
      wednesday: [{ open: 540, close: 1200 }],
      thursday: [{ open: 540, close: 1200 }],
      friday: [{ open: 540, close: 1200 }],
      saturday: [{ open: 600, close: 900 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 32,
    lat: 19.3482243,
    lng: -99.1606426,
  },
  {
    slug: "orquidea",
    name: "Consultorio Dental Orquídea",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Hortensias 72 A, Ciudad Jardín, Coyoacán, CDMX, CP 04370",
    locality: "Coyoacán",
    phoneDisplay: "+52 55 6085 2677",
    phoneDigits: "525560852677",
    hours: {
      monday: [{ open: 660, close: 1140 }],
      tuesday: [{ open: 660, close: 1140 }],
      wednesday: [{ open: 660, close: 1140 }],
      thursday: [{ open: 660, close: 1140 }],
      friday: [{ open: 660, close: 1140 }],
      saturday: [{ open: 540, close: 840 }],
      sunday: [],
    },
    rating: 4.9,
    reviews: 28,
    instagram: "https://www.instagram.com/grupo.floradental/",
    lat: 19.3374741,
    lng: -99.1449984,
  },
  {
    slug: "origin-dental",
    name: "ORIGIN Dental Center",
    category: "dentista",
    tagline: "Salud bucal para toda la familia",
    address: "Cerro del Fortín 112, Campestre Churubusco, Coyoacán, CDMX, CP 04200",
    locality: "Coyoacán",
    phoneDisplay: "+52 56 2165 1295",
    phoneDigits: "525621651295",
    hours: {
      monday: [{ open: 600, close: 1140 }],
      tuesday: [{ open: 600, close: 1140 }],
      wednesday: [{ open: 600, close: 1140 }],
      thursday: [{ open: 600, close: 1140 }],
      friday: [{ open: 600, close: 1140 }],
      saturday: [{ open: 510, close: 960 }],
      sunday: [],
    },
    rating: 5.0,
    reviews: 27,
    facebook: "https://www.facebook.com/dentistaorigin/",
    lat: 19.3405524,
    lng: -99.1422971,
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

/** Foto de portada por giro: Unsplash, uso libre bajo la Unsplash License. */
export const HERO_PHOTOS: Record<Category, { src: string; alt: string; credit: string }> = {
  veterinaria: {
    src: "https://images.unsplash.com/photo-1770836037793-95bdbf190f71?auto=format&fit=crop&w=1200&q=70",
    alt: "Veterinaria revisando a un perro en consulta",
    credit: "Foto: Alexander Mass / Unsplash",
  },
  dentista: {
    src: "https://images.unsplash.com/photo-1681939282781-341ac4f61996?auto=format&fit=crop&w=1200&q=70",
    alt: "Dentista revisando los dientes de una paciente",
    credit: "Foto: SoyBreno / Unsplash",
  },
};

/** Titular de la portada: parte normal, parte resaltada y cierre. */
export function heroHeadline(category: Category): [string, string, string] {
  return category === "veterinaria"
    ? ["Tu mascota, ", "atendida con cariño", " cerca de casa"]
    : ["Tu sonrisa, ", "en buenas manos", " cerca de casa"];
}

/** Calle y número (primer tramo de la dirección). */
export function shortAddress(b: Business): string {
  return b.address.split(",")[0].trim();
}

export function categoryLabel(category: Category): string {
  return category === "veterinaria" ? "Veterinaria" : "Clínica dental";
}
