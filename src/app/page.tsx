// Portada sin lista de demos: cada muestra se comparte solo por su enlace
// directo (/demo/<slug>), para que un negocio no vea las muestras de otros.
export default function Home() {
  return (
    <main>
      <div className="container">
        <section className="index-hero">
          <h1>Muestras de páginas web para negocios locales</h1>
          <p>
            Así se vería la página de tu negocio: servicios, horarios, ubicación y
            citas por WhatsApp, todo en un solo lugar. Si recibiste un enlace a tu
            muestra, ábrelo para verla.
          </p>
        </section>
      </div>
    </main>
  );
}
