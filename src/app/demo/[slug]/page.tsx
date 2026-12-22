import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BUSINESSES,
  DAY_LABELS,
  DAY_ORDER,
  HERO_PHOTOS,
  categoryLabel,
  exampleServices,
  getBusiness,
  heroHeadline,
  mapsUrl,
  shortAddress,
  whatsappUrl,
} from "../../../lib/businesses";
import { formatDayHours, summarizeHours } from "../../../lib/hours";
import OpenBadge from "../../../components/OpenBadge";
import Stars from "../../../components/Stars";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  PawIcon,
  PhoneIcon,
  PinIcon,
  StarIcon,
  ToothIcon,
  WhatsAppIcon,
} from "../../../components/Icons";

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
  const wa = whatsappUrl(b);
  const maps = mapsUrl(b);
  const tel = `tel:+${b.phoneDigits}`;
  const phoneShort = b.phoneDisplay.replace(/^\+52\s*/, "");
  const photo = HERO_PHOTOS[b.category];
  const [h1a, h1b, h1c] = heroHeadline(b.category);
  const street = shortAddress(b);
  const reviewsText = `${b.reviews ?? 0} ${b.reviews === 1 ? "reseña" : "reseñas"}`;

  const todayKey = (() => {
    const wd =
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Mexico_City",
        weekday: "short",
      })
        .formatToParts(new Date())
        .find((p) => p.type === "weekday")?.value ?? "Mon";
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
    <main className={isVet ? "theme theme-vet" : "theme theme-dent"}>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand">
            <span className="brand-logo">{isVet ? <PawIcon /> : <ToothIcon />}</span>
            <span className="brand-text">
              <strong>{b.name}</strong>
              <small>{b.locality} · CDMX</small>
            </span>
          </div>
          <div className="header-actions">
            <a className="btn btn-ghost btn-sm hide-mobile" href={tel}>
              <PhoneIcon /> {phoneShort}
            </a>
            <a className="btn btn-wa btn-sm" href={wa} target="_blank" rel="noopener">
              <WhatsAppIcon /> Agendar cita
            </a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <span className="pill-dot" aria-hidden="true" />
              {categoryLabel(b.category)} en {b.locality}
            </span>
            <h1>
              {h1a}
              <span className="accent">{h1b}</span>
              {h1c}
            </h1>
            <p className="lead">
              <strong>{b.name}</strong> está en {street}, en {b.locality}.{" "}
              {isVet
                ? "Agenda la cita de tu mascota en un minuto por WhatsApp."
                : "Agenda tu cita en un minuto por WhatsApp."}
            </p>

            {b.rating !== null && (
              <p className="hero-rating">
                <Stars rating={b.rating} size="1.15rem" />
                <strong>{b.rating.toFixed(1)} en Google</strong>
                <span className="muted">· {reviewsText}</span>
              </p>
            )}

            <div className="hero-actions">
              <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">
                <WhatsAppIcon /> Agendar por WhatsApp
              </a>
              <a className="btn btn-ghost" href={maps} target="_blank" rel="noopener">
                <PinIcon /> Cómo llegar
              </a>
            </div>

            <div className="hero-meta">
              <OpenBadge hours={b.hours} />
              <span className="meta-item">
                <PinIcon size={16} /> {street}, {b.locality}
              </span>
            </div>
          </div>

          <figure className="hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} loading="eager" />
            <a className="photo-card" href={wa} target="_blank" rel="noopener">
              <span>
                <strong>¿Es tu primera visita?</strong>
                <small>Escríbenos y te ayudamos a agendar.</small>
              </span>
              <span className="photo-card-cta">
                Escribir <ArrowIcon />
              </span>
            </a>
          </figure>
        </div>

        <div className="container info-cards">
          <div className="info-card">
            <span className="info-icon">
              <ClockIcon />
            </span>
            <div>
              <h3>Horario</h3>
              <p>{summarizeHours(b.hours)}</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">
              <PinIcon />
            </span>
            <div>
              <h3>En {b.locality}</h3>
              <p>{b.address}</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">
              <StarIcon />
            </span>
            <div>
              {b.rating !== null ? (
                <>
                  <h3>{b.rating.toFixed(1)} en Google</h3>
                  <p>Calificación en su ficha de Google ({reviewsText}).</p>
                </>
              ) : (
                <>
                  <h3>Atención por WhatsApp</h3>
                  <p>Escríbenos y te respondemos.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Servicios</span>
          <h2>Lo que puedes encontrar aquí</h2>
          <div className="services">
            {exampleServices(b.category).map((s) => (
              <div key={s} className="service">
                <span className="info-icon">
                  <CheckIcon />
                </span>
                <div>
                  <strong>{s}</strong>
                  <small>Servicio de ejemplo</small>
                </div>
              </div>
            ))}
          </div>
          <p className="note-example">
            Los servicios mostrados son ejemplos del giro. Pregunta por WhatsApp por los
            servicios y costos actuales.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Horarios</span>
            <h2>Cuándo visitarnos</h2>
            <p className="section-sub">Horario de atención publicado en Google.</p>
            {b.hours === null ? (
              <div className="hours-card">
                <div className="hours-row">
                  <span className="day">Horarios</span>
                  <span className="time">No publicados en Google — consúltalos por WhatsApp</span>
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
                      className={`hours-row${isToday ? " today" : ""}${
                        intervals.length === 0 ? " closed" : ""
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

          <div>
            <span className="eyebrow">Visítanos</span>
            <h2>Encuéntranos</h2>
            <p className="section-sub">{b.address}</p>
            <div className="visit-card">
              <a className="btn btn-ghost btn-block" href={maps} target="_blank" rel="noopener">
                <PinIcon /> Abrir en Google Maps
              </a>
              <a className="btn btn-ghost btn-block" href={tel}>
                <PhoneIcon /> {b.phoneDisplay}
              </a>
              {(b.facebook || b.instagram) && (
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
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <h2>¿Necesitas una cita?</h2>
            <p>Escríbenos por WhatsApp y te atendemos.</p>
            <div className="hero-actions center">
              <a className="btn btn-wa" href={wa} target="_blank" rel="noopener">
                <WhatsAppIcon /> Agendar por WhatsApp
              </a>
              <a className="btn btn-ghost" href={tel}>
                <PhoneIcon /> Llamar
              </a>
            </div>
          </div>

          <div className="demo-note">
            Página de muestra — esta es una demostración de cómo se vería el sitio web de{" "}
            {b.name}. Datos tomados de su perfil público en Google. {photo.credit}.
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
          <WhatsAppIcon /> WhatsApp
        </a>
        <a className="btn btn-ghost" href={maps} target="_blank" rel="noopener">
          <PinIcon /> Cómo llegar
        </a>
      </div>
    </main>
  );
}
