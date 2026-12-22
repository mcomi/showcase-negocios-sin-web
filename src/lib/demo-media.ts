// Medios y textos extraídos de las demos originales de Muse
// (HTML exportados de cada artefacto landing-demo-*).
// Las fotos se guardan como base64 en public/assets-b64/<slug>/ y el
// script scripts/decode-assets.mjs las decodifica a public/assets/<slug>/
// durante el prebuild, antes de `next build`.
//
// Clínica Dental Avante no tiene fotos en su demo original: su hero y sus
// servicios son solo texto, igual que en la demo de Muse.

export interface DemoService {
  name: string;
  description: string;
  /** Ruta pública de la foto, ej. /assets/veterinaria-fara/servicio-1.jpg */
  image?: string;
  alt?: string;
}

export interface DemoMedia {
  /** Título del hero tal como está en la demo original. */
  heroTitle: string;
  /** Subtítulo del hero; vacío cuando la demo no tiene. */
  heroLead?: string;
  heroImage?: string;
  heroAlt?: string;
  services: DemoService[];
}

export const DEMO_MEDIA: Record<string, DemoMedia> = {
  "veterinaria-fara": {
    heroTitle: "Tu mascota, atendida con cariño cerca de casa",
    heroLead: "Veterinaria Fara — servicio de calidad para su mascota al 100%. Estamos en Mixtecas 45, en Coyoacán. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/veterinaria-fara/hero.jpg",
    heroAlt: "Veterinaria revisando a un perrito con estetoscopio en una clínica",
    services: [
      { name: "Consulta general", description: "Revisión de salud para perros y gatos: chequeo general, seguimiento y orientación para cuidar a tu mascota día a día.", image: "/assets/veterinaria-fara/servicio-1.jpg", alt: "Perro y gato mirando a la cámara, ejemplo de consulta general para perros y gatos" },
      { name: "Vacunación y desparasitación", description: "Prevención es salud: esquemas de vacunación y desparasitación para mantener protegida a tu mascota en cada etapa.", image: "/assets/veterinaria-fara/servicio-2.jpg", alt: "Veterinaria aplicando una vacuna a un gato en una mesa de revisión" },
      { name: "Estética canina y felina", description: "Baño, cepillado y arreglo para que tu perro o gato se vea y se sienta bien, con un trato paciente y cuidadoso.", image: "/assets/veterinaria-fara/servicio-3.jpg", alt: "Perro pequeño siendo cepillado durante una sesión de estética canina" },
    ],
  },
  "clinica-dental-avante": {
    heroTitle: "Clínica Dental Avante",
    services: [
      { name: "Odontología general", description: "Revisión, diagnóstico y atención de los problemas dentales más comunes para mantener tu boca sana." },
      { name: "Limpieza dental", description: "Limpieza profesional para remover placa y sarro, y ayudar a prevenir caries y problemas de encías." },
      { name: "Estética dental", description: "Tratamientos enfocados en mejorar la apariencia de tu sonrisa, con un aspecto natural y armonioso." },
      { name: "Ortodoncia", description: "Corrección de la alineación de los dientes para mejorar la mordida, la función y la estética." },
    ],
  },
  "pets-home": {
    heroTitle: "Tu mascota, atendida con cariño cerca de casa",
    heroLead: "Clínica Veterinaria Pets Home está en Fuentes Brotantes 26-Loc A-1, en Benito Juárez, y abre todos los días. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/pets-home/hero.jpg",
    heroAlt: "Veterinaria revisando a un perrito con estetoscopio en una clínica",
    services: [
      { name: "Consulta general", description: "Revisión de salud para perros y gatos: chequeo general, seguimiento y orientación para cuidar a tu mascota día a día.", image: "/assets/pets-home/servicio-1.jpg", alt: "Perro y gato mirando a la cámara, ejemplo de consulta general para perros y gatos" },
      { name: "Vacunación y desparasitación", description: "Prevención es salud: esquemas de vacunación y desparasitación para mantener protegida a tu mascota en cada etapa.", image: "/assets/pets-home/servicio-2.jpg", alt: "Veterinaria aplicando una vacuna a un gato en una mesa de revisión" },
      { name: "Estética canina y felina", description: "Baño, cepillado y arreglo para que tu perro o gato se vea y se sienta bien, con un trato paciente y cuidadoso.", image: "/assets/pets-home/servicio-3.jpg", alt: "Perro pequeño siendo cepillado durante una sesión de estética canina" },
    ],
  },
  "knitos-cia": {
    heroTitle: "Tu mascota, atendida con cariño cerca de casa",
    heroLead: "Veterinaria K'nitos & Cia está en Av. Sta. Ana 320, en Coyoacán. Agenda la cita de tu mascota en un minuto por WhatsApp.",
    heroImage: "/assets/knitos-cia/hero.jpg",
    heroAlt: "Veterinaria revisando a un perrito con estetoscopio en una clínica",
    services: [
      { name: "Consulta general", description: "Revisión de salud para perros y gatos: chequeo general, seguimiento y orientación para cuidar a tu mascota día a día.", image: "/assets/knitos-cia/servicio-1.jpg", alt: "Perro y gato mirando a la cámara, ejemplo de consulta general para perros y gatos" },
      { name: "Vacunación y desparasitación", description: "Prevención es salud: esquemas de vacunación y desparasitación para mantener protegida a tu mascota en cada etapa.", image: "/assets/knitos-cia/servicio-2.jpg", alt: "Veterinaria aplicando una vacuna a un gato en una mesa de revisión" },
      { name: "Estética canina y felina", description: "Baño, cepillado y arreglo para que tu perro o gato se vea y se sienta bien, con un trato paciente y cuidadoso.", image: "/assets/knitos-cia/servicio-3.jpg", alt: "Perro pequeño siendo cepillado durante una sesión de estética canina" },
    ],
  },
  "esparza-veterinaria": {
    heroTitle: "Tu mascota, atendida con cariño cerca de casa",
    heroLead: "Esparza Veterinaria está en C. Elena 140, en Benito Juárez. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/esparza-veterinaria/hero.jpg",
    heroAlt: "Veterinaria revisando a un perrito con estetoscopio en una clínica",
    services: [
      { name: "Consulta general", description: "Revisión de salud para perros y gatos: chequeo general, seguimiento y orientación para cuidar a tu mascota día a día.", image: "/assets/esparza-veterinaria/servicio-1.jpg", alt: "Perro y gato mirando a la cámara, ejemplo de consulta general para perros y gatos" },
      { name: "Vacunación y desparasitación", description: "Prevención es salud: esquemas de vacunación y desparasitación para mantener protegida a tu mascota en cada etapa.", image: "/assets/esparza-veterinaria/servicio-2.jpg", alt: "Veterinaria aplicando una vacuna a un gato en una mesa de revisión" },
      { name: "Estética canina y felina", description: "Baño, cepillado y arreglo para que tu perro o gato se vea y se sienta bien, con un trato paciente y cuidadoso.", image: "/assets/esparza-veterinaria/servicio-3.jpg", alt: "Perro pequeño siendo cepillado durante una sesión de estética canina" },
    ],
  },
  "the-dog-and-the-cat": {
    heroTitle: "Tu mascota, atendida con cariño cerca de casa",
    heroLead: "Veterinaria The Dog and The Cat está en Isabel La Católica 931, en Benito Juárez. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/the-dog-and-the-cat/hero.jpg",
    heroAlt: "Veterinaria revisando a un perrito con estetoscopio en una clínica",
    services: [
      { name: "Consulta general", description: "Revisión de salud para perros y gatos: chequeo general, seguimiento y orientación para cuidar a tu mascota día a día.", image: "/assets/the-dog-and-the-cat/servicio-1.jpg", alt: "Perro y gato mirando a la cámara, ejemplo de consulta general para perros y gatos" },
      { name: "Vacunación y desparasitación", description: "Prevención es salud: esquemas de vacunación y desparasitación para mantener protegida a tu mascota en cada etapa.", image: "/assets/the-dog-and-the-cat/servicio-2.jpg", alt: "Veterinaria aplicando una vacuna a un gato en una mesa de revisión" },
      { name: "Estética canina y felina", description: "Baño, cepillado y arreglo para que tu perro o gato se vea y se sienta bien, con un trato paciente y cuidadoso.", image: "/assets/the-dog-and-the-cat/servicio-3.jpg", alt: "Perro pequeño siendo cepillado durante una sesión de estética canina" },
    ],
  },
  "kokoa": {
    heroTitle: "Tu sonrisa, cuidada con calma cerca de casa",
    heroLead: "Clínica Dental kököa — atención dental en Calz. de Tlalpan 1230, en Benito Juárez. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/kokoa/hero.jpg",
    heroAlt: "Dentista conversando con una paciente sentada en el sillón dental de una clínica moderna",
    services: [
      { name: "Limpieza dental", description: "Retiro de sarro y placa para mantener dientes y encías sanos, con revisión general de tu salud bucal.", image: "/assets/kokoa/servicio-1.jpg", alt: "Paciente recibiendo una limpieza dental profesional con instrumentos dentales" },
      { name: "Ortodoncia y brackets", description: "Tratamientos para alinear tus dientes poco a poco y mejorar tu mordida y tu sonrisa.", image: "/assets/kokoa/servicio-2.jpg", alt: "Sonrisa con brackets metálicos, ejemplo de tratamiento de ortodoncia" },
      { name: "Resinas y blanqueamiento", description: "Restauraciones estéticas del color de tu diente y blanqueamiento para una sonrisa más luminosa.", image: "/assets/kokoa/servicio-3.jpg", alt: "Sonrisa amplia con dientes blancos y alineados, ejemplo de blanqueamiento dental" },
    ],
  },
  "dental-clinic": {
    heroTitle: "Tu sonrisa, sana y cuidada cerca de casa",
    heroLead: "Dental Clinic — atención dental en Av. División del Nte. 3345, en Coyoacán. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/dental-clinic/hero.jpg",
    heroAlt: "Dentista atendiendo a una paciente en el sillón de una clínica dental moderna",
    services: [
      { name: "Limpieza dental", description: "Revisión y limpieza profesional para retirar sarro y placa, y mantener dientes y encías sanos día a día.", image: "/assets/dental-clinic/servicio-1.jpg", alt: "Dentista realizando una limpieza dental con espejo e instrumentos a una paciente" },
      { name: "Ortodoncia y brackets", description: "Alineación de los dientes con brackets y seguimiento periódico para lograr una sonrisa derecha y funcional.", image: "/assets/dental-clinic/servicio-2.jpg", alt: "Primer plano de una sonrisa con brackets metálicos de ortodoncia" },
      { name: "Resinas y blanqueamiento", description: "Restauraciones del color de tu diente y blanqueamiento para recuperar el brillo natural de tu sonrisa.", image: "/assets/dental-clinic/servicio-3.jpg", alt: "Sonrisa amplia con dientes blancos y parejos, ejemplo de blanqueamiento dental" },
    ],
  },
  "dente": {
    heroTitle: "Tu sonrisa, sana y cuidada cerca de casa",
    heroLead: "Clínica Dental Dente — cuidado dental en Av. Coyoacán 733, Benito Juárez, dentro de Grupo Médico Byo. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/dente/hero.jpg",
    heroAlt: "Dentista revisando a una paciente en el sillón dental de una clínica moderna",
    services: [
      { name: "Limpieza dental", description: "Revisión y limpieza profesional para retirar sarro y placa, y mantener dientes y encías sanos en el día a día.", image: "/assets/dente/servicio-1.jpg", alt: "Dentista realizando una limpieza dental con instrumento ultrasónico" },
      { name: "Ortodoncia y brackets", description: "Tratamiento para alinear los dientes y corregir la mordida, con seguimiento durante todo el proceso.", image: "/assets/dente/servicio-2.jpg", alt: "Sonrisa con brackets metálicos, ejemplo de tratamiento de ortodoncia" },
      { name: "Resinas y blanqueamiento", description: "Restauraciones del color del diente y blanqueamiento para una sonrisa más uniforme y luminosa.", image: "/assets/dente/servicio-3.jpg", alt: "Sonrisa amplia con dientes blancos, ejemplo de resinas y blanqueamiento" },
    ],
  },
  "brackets-dentales": {
    heroTitle: "Tu sonrisa, sana y alineada cerca de casa",
    heroLead: "Brackets Dentales — tu clínica dental en Jorge Enciso 1751, en Iztapalapa. Agenda tu cita en un minuto por WhatsApp.",
    heroImage: "/assets/brackets-dentales/hero.jpg",
    heroAlt: "Dentista revisando a una paciente en el sillón dental de una clínica",
    services: [
      { name: "Limpieza dental", description: "Retiro de sarro y placa para mantener dientes y encías sanos, con revisión general de tu salud bucal.", image: "/assets/brackets-dentales/servicio-1.webp", alt: "Dentista realizando una limpieza dental a una paciente" },
      { name: "Ortodoncia y brackets", description: "Tratamiento para alinear tus dientes y corregir tu mordida, con seguimiento durante todo el proceso.", image: "/assets/brackets-dentales/servicio-2.jpg", alt: "Paciente sonriendo con brackets durante una revisión de ortodoncia" },
      { name: "Resinas y blanqueamiento", description: "Restauraciones estéticas y blanqueamiento para cuidar el color y la apariencia natural de tu sonrisa.", image: "/assets/brackets-dentales/servicio-3.jpg", alt: "Sonrisa con dientes blancos y sanos, ejemplo de blanqueamiento dental" },
    ],
  },
};

export function getDemoMedia(slug: string): DemoMedia | undefined {
  return DEMO_MEDIA[slug];
}
