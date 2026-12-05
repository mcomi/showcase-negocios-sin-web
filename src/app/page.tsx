import Link from "next/link";
import { BUSINESSES, categoryLabel } from "../lib/businesses";
import Stars from "../components/Stars";

export default function Home() {
  return (
    <main>
      <div className="container">
        <section className="index-hero">
          <h1>Muestras de páginas web para negocios locales</h1>
          <p>
            Así se vería la página de tu negocio: servicios, horarios, ubicación y
            citas por WhatsApp, todo en un solo lugar. Toca una muestra para verla.
          </p>
        </section>

        <div className="demo-grid">
          {BUSINESSES.map((b) => (
            <Link key={b.slug} href={`/demo/${b.slug}`} className="demo-card">
              <span
                className={`chip ${b.category === "veterinaria" ? "chip-vet" : "chip-dent"}`}
              >
                {categoryLabel(b.category)}
              </span>
              <h2>{b.name}</h2>
              <p className="addr">{b.address}</p>
              <p className="meta">
                {b.rating !== null && (
                  <>
                    <Stars rating={b.rating} />
                    <strong>{b.rating.toFixed(1)}</strong>
                    <span className="reviews">
                      ({b.reviews ?? 0} {b.reviews === 1 ? "reseña" : "reseñas"} en Google)
                    </span>
                  </>
                )}
              </p>
              <p className={`go ${b.category === "veterinaria" ? "go-vet" : "go-dent"}`}>
                Ver muestra →
              </p>
            </Link>
          ))}
        </div>

        <div className="demo-note">
          Páginas de muestra creadas con los datos públicos de cada negocio en
          Google. Los servicios mostrados son ejemplos del giro.
        </div>
      </div>

      <footer className="site-footer">
        <div className="container">
          Muestras de páginas web — Veterinarias y dentistas de Coyoacán,
          Benito Juárez e Iztapalapa, CDMX.
        </div>
      </footer>
    </main>
  );
}
