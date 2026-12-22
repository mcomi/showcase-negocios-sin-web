import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BUSINESSES,
  DAY_LABELS,
  DAY_ORDER,
  HERO_PHOTOS,
  categoryLabel,
  exampleServices,
  getBusiness,
  mapsUrl,
  whatsappUrl,
} from "../../../lib/businesses";
import { getDemoMedia } from "../../../lib/demo-media";
import { demoTheme } from "../../../lib/themes";
import { formatDayHours } from "../../../lib/hours";
import OpenBadge from "../../../components/OpenBadge";
import Stars from "../../../components/Stars";

export const dynamicParams = false;

export function generateStaticParams() {
  return BUSINESSES.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const b = getBusiness(slug);
    if (!b) return { title: "Muestra no encontrada" };
    return {
      title: `${b.name} — ${categoryLabel(b.category)} en ${b.locality}`,
      description: `${b.name}, ${b.address}. ${b.tagline}. Agenda por WhatsApp.`,
    };
  });
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = getBusiness(slug);
  if (!b) notFound();

  const isVet = b.category === "veterinaria";
  const heroClass = isVet ? "hero hero-vet" : "hero hero-dent";
  const eyebrowClass = isVet ? "eyebrow eyebrow-vet" : "eyebrow eyebrow-dent";
  const ctaClass = isVet ? "cta cta-vet" : "cta cta-dent";
  const wa = whatsappUrl(b);
  const maps = mapsUrl(b);
  const media = getDemoMedia(slug);
  // Las 15 demos de la tanda 2 no tienen fotos propias: hero con foto
  // genérica del giro (Unsplash, con crédito) y servicios genéricos de
  // ejemplo, sin foto. Las 10 originales conservan sus fotos propias.
  const genericPhoto = media?.heroImage ? null : HERO_PHOTOS[b.category];
  const heroImage = media?.heroImage ?? genericPhoto?.src;
  const heroAlt = media?.heroAlt ?? genericPhoto?.alt ?? b.name;
  const services =
    media?.services ??
    exampleServices(b.category).map((name) => ({
      name,
      description:
        b.category === "veterinaria"
          ? "Servicio de ejemplo del giro veterinario. Pregunta por WhatsApp por la atención actual."
          : "Servicio de ejemplo del giro dental. Pregunta por WhatsApp por la atención actual.",
      image: undefined as string | undefined,
      alt: undefined as string | undefined,
    }));

  const todayKey = (() => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Mexico_City",
      weekday: "short",
    }).formatToParts(new Date());
    const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const map: Record<string, string> = {
      Mon: "monday",
      Tue: "tuesday",
      Wed: "wednesday",
      Thu: "thursday",
      Fri: "friday",
      Sat: "saturday",
      Sun: "sunday",
    };
    return map[wd] ?? "monday";
  })();

  return (
    <main data-theme={demoTheme(slug)}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand">
            {b.name}
            <small>
              {categoryLabel(b.category)} · {b.locality}
            </small>
          </Link>
          <a className="btn btn-wa btn-sm" href={wa} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </div>
      </header>

      <section className={heroClass}>
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className={eyebrowClass}>{categoryLabel(b.category)}</span>
              <h1>{media?.heroTitle ?? b.name}</h1>
              <p className="tagline">{media?.heroLead ?? b.tagline}</p>

              {b.rating !== null && (
                <p className="hero-rating">
                  <Stars rating={b.rating} />
                  <strong>{b.rating.toFixed(1)}</strong>
                  <span className="reviews">
                    · {b.reviews ?? 0} {b.reviews === 1 ? "reseña" : "reseñas"} en Google
                  </span>
                </p>
              )}

              <div className="hero-actions">
                <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">
                  Agendar por WhatsApp
                </a>
                <a className="btn btn-outline" href={maps} target="_blank" rel="noopener">
                  Cómo llegar
                </a>
                <a className="btn btn-outline" href={`tel:${b.phoneDigits}`}>
                  Llamar
                </a>
              </div>

              <OpenBadge hours={b.hours} />
            </div>
            {heroImage && (
              <div className="hero-media">
                <img src={heroImage} alt={heroAlt} />
                <div className="hero-card">
                  <div>
                    <b>¿Es tu primera visita?</b>
                    <span>Escríbenos y te ayudamos a agendar.</span>
                  </div>
                  <a href={wa} target="_blank" rel="noopener">
                    Escribir →
                  </a>
                </div>
                {genericPhoto && (
                  <p className="photo-credit">{genericPhoto.credit}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="facts">
            <div className="fact">
              <p className="label">Calificación</p>
              <p className="value">
                {b.rating !== null ? (
                  <>
                    ★ {b.rating.toFixed(1)}{" "}
                    <small>
                      · {b.reviews ?? 0} {b.reviews === 1 ? "reseña" : "reseñas"}
                    </small>
                  </>
                ) : (
                  "Sin calificar"
                )}
              </p>
            </div>
            <div className="fact">
              <p className="label">Zona</p>
              <p className="value">{b.locality}</p>
            </div>
            <div className="fact">
              <p className="label">Teléfono</p>
              <p className="value">
                <a href={`tel:${b.phoneDigits}`}>{b.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Servicios</h2>
          <p className="section-sub">Lo que puedes encontrar aquí</p>
          <div className="services">
            {services.map((s) => (
              <article key={s.name} className="service">
                {s.image && (
                  <img
                    className="service-img"
                    src={s.image}
                    alt={s.alt ?? s.name}
                    loading="lazy"
                  />
                )}
                <div className="service-body">
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <span>Servicio de ejemplo</span>
                </div>
              </article>
            ))}
          </div>
          <p className="note-example">
            Los servicios mostrados son ejemplos del giro. Pregunta por WhatsApp
            por los servicios y costos actuales.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Horarios</h2>
          <p className="section-sub">Horario de atención publicado en Google</p>
          {b.hours === null ? (
            <div className="hours-card">
              <div className="hours-row">
                <span className="day">Horarios</span>
                <span className="time">
                  No publicados en Google — consúltalos por WhatsApp
                </span>
              </div>
            </div>
          ) : (
            <div className="hours-card">
              {DAY_ORDER.map((day) => {
                const intervals = b.hours?.[day] ?? [];
                const isToday = day === todayKey;
                return (
                  <div
                    key={day}
                    className={`hours-row ${isToday ? `today${isVet ? "" : " today-dent"}` : ""} ${
                      intervals.length === 0 ? "closed" : ""
                    }`}
                  >
                    <span className="day">
                      {DAY_LABELS[day]}
                      {isToday ? " (hoy)" : ""}
                    </span>
                    <span className="time">{formatDayHours(intervals)}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Visítanos</h2>
          <p className="section-sub">Encuéntranos en</p>
          <div className="visit-grid">
            <div className="visit-card">
              <h3>Dirección</h3>
              <address>{b.address}</address>
              <a className="btn btn-outline btn-sm" href={maps} target="_blank" rel="noopener">
                Abrir en Google Maps
              </a>
            </div>
            <div className="visit-card">
              <h3>Contacto</h3>
              <p style={{ marginBottom: 12 }}>
                <a href={`tel:${b.phoneDigits}`}>{b.phoneDisplay}</a>
              </p>
              <div className="social-links">
                {b.facebook && (
                  <a href={b.facebook} target="_blank" rel="noopener">
                    Facebook
                  </a>
                )}
                {b.instagram && (
                  <a href={b.instagram} target="_blank" rel="noopener">
                    Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={ctaClass}>
            <h2>{isVet ? "¿Listo para agendar la cita de tu mascota?" : "¿Listo para agendar tu cita?"}</h2>
            <p>Escríbenos por WhatsApp y te atendemos.</p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">
                Agendar por WhatsApp
              </a>
              <a className="btn btn-tel" href={`tel:${b.phoneDigits}`}>
                Llamar
              </a>
            </div>
          </div>

          <div className="demo-note">
            Página de muestra — esta es una demostración de cómo se vería el
            sitio web de {b.name}. Datos tomados de su perfil público en Google.
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          {b.name} · {b.address} · {b.phoneDisplay}
        </div>
      </footer>

      <div className="mobile-bar">
        <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a className="btn btn-outline" href={maps} target="_blank" rel="noopener">
          Cómo llegar
        </a>
      </div>
    </main>
  );
}
