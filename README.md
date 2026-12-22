# Showcase — negocios sin web (piloto Coyoacán / Taxqueña)

Sitio pequeño en Next.js (App Router) con una página demo por negocio del
piloto: 10 de la primera tanda (3 dic 2026) y 15 de la segunda, en Coyoacán
(22 dic 2026). Rutas limpias tipo `/demo/veterinaria-fara`, más una portada
genérica que no lista las demos.

## Qué contiene

- `/` — portada sin lista de demos: cada muestra se comparte solo por su enlace directo.
- `/demo/veterinaria-fara`
- `/demo/clinica-dental-avante`
- `/demo/pets-home`
- `/demo/knitos-cia`
- `/demo/esparza-veterinaria`
- `/demo/the-dog-and-the-cat`
- `/demo/kokoa`
- `/demo/dental-clinic`
- `/demo/dente`
- `/demo/brackets-dentales`

Tanda 2 (Coyoacán, datos de Google Maps al 22 dic 2026):

- `/demo/clinica-para-mascotas-svi`
- `/demo/hospital-veterinario-del-sur`
- `/demo/mikan`
- `/demo/cecuvet`
- `/demo/capital-vet-center`
- `/demo/zoolandia`
- `/demo/bicu`
- `/demo/campestre-veterinaria`
- `/demo/rocapek`
- `/demo/edental`
- `/demo/mas-sonrisas`
- `/demo/godent`
- `/demo/odint`
- `/demo/orquidea`
- `/demo/origin-dental`

Cada demo incluye: header con el nombre, hero con botones de WhatsApp (wa.me
con el teléfono real) y Google Maps (coordenadas reales), indicador de
abierto/cerrado en vivo según el horario publicado (hora de CDMX), 3 datos
rápidos, 3 servicios genéricos del giro marcados como ejemplos, horarios de
la semana, sección Visítanos, CTA final y nota discreta de página de muestra.
Diseño móvil primero con barra fija de WhatsApp / Cómo llegar.

## Diseño

- El estilo parte de la demo de K'nitos & Cia hecha en Muse: hero con título
  grande, foto con la tarjeta "¿Es tu primera visita?", tarjetas de horario,
  ubicación y calificación, y botones verdes de WhatsApp.
- Cada demo tiene tema claro u oscuro asignado por negocio en
  `src/lib/themes.ts` (no depende del sistema del visitante). Los dentistas
  van siempre en claro con acento azul. Las veterinarias van en claro cálido,
  salvo seis en oscuro con acento menta (K'nitos, SVI, Hospital Veterinario
  del Sur, Cecuvet, Capital Vet Center y Campestre).
- Las 10 demos de la primera tanda usan las fotos y textos de sus demos
  originales de Muse (`src/lib/demo-media.ts`). Las 15 de la tanda 2 usan una
  foto genérica del giro de Unsplash (uso libre bajo la Unsplash License, con
  crédito en la página) y servicios de ejemplo marcados como tales.
- Las fotos de Muse y las fuentes (Sora y Manrope) se guardan en base64
  (`public/assets-b64/`, `src/app/fonts/*.woff2.b64`) y
  `scripts/decode-assets.mjs` las decodifica en el `prebuild`, también en
  Vercel. Los archivos generados no se suben al repo.

## Fuente de datos

- Tanda 1: `~/workspace/user/files/piloto-negocios-sin-web/targets-piloto-2026-12-03.csv`
  (datos publicados en Google al 3 de diciembre de 2026).
- Tanda 2: fichas públicas de Google Maps al 22 de diciembre de 2026
  (dirección, teléfono, horario, calificación y coordenadas). Los datos viven en
`src/lib/businesses.ts`.

No se inventaron precios, promociones, testimonios ni servicios específicos
del negocio. Casos especiales del CSV, resueltos así:

- **Dental Clinic** no publica horarios en Google: su página no muestra
  indicador de abierto/cerrado ni tabla de horarios; dice "Horarios no
  publicados en Google — consúltalos por WhatsApp".
- **Veterinaria K'nitos & Cia**: el CSV trae la dirección con el CP
  antepuesto ("04420, Av. Sta. Ana 320..."); se limpió a
  "Av. Sta. Ana 320, Coyoacán, CDMX, CP 04420".
- **Clínica Dental Dente**: el CSV trae "Grupo Médico Byo, Av. Coyoacán
  733..."; se presenta como "Av. Coyoacán 733, Benito Juárez, CDMX, CP 03100
  (Grupo Médico Byo)".
- El otro **Dental Clinic** del CSV (Av. Cafetales 1712) NO es de la tanda y
  no tiene página.

## Desarrollo local

```bash
npm install
node scripts/decode-assets.mjs   # fotos y fuentes; npm run build lo hace solo
npm run dev      # http://localhost:3000
npm run build    # verificación de build de producción
npm start        # sirve el build
```

Requisitos: Node.js 18.18+ (probado con Node 24) y npm.

## Despliegue en Vercel

Opción A — desde el panel de Vercel:

1. Sube este proyecto a un repositorio de GitHub.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Framework preset: **Next.js** (se detecta solo). No hay variables de
   entorno. Comando de build: `npm run build`.
4. Deploy. Cada demo queda en `https://<tu-proyecto>.vercel.app/demo/<slug>`.

Opción B — con la CLI de Vercel:

```bash
npm install -g vercel
vercel login
vercel        # primer despliegue (preview)
vercel --prod # despliegue a producción
```

Para usar un dominio propio: en el proyecto de Vercel, Settings → Domains,
agrega el dominio y sigue las instrucciones de DNS.

## Agregar más demos

1. Agrega el negocio a `BUSINESSES` en `src/lib/businesses.ts` (slug, datos
   reales del CSV, horarios en minutos desde medianoche).
2. `npm run build` para verificar que la ruta nueva se genera.
3. La portada no lista las demos; comparte el enlace `/demo/<slug>` directo.
4. Si el negocio debe ir en tema oscuro, agrega su slug a `DARK_SLUGS` en
   `src/lib/themes.ts`. Sin fotos propias en `src/lib/demo-media.ts`, usa la
   foto genérica de su giro.

## Estado

Desplegado en Vercel (proyecto `showcase-negocios-sin-web`); cada push a
`main` publica a producción y cada rama tiene su vista previa. Las 25 demos
están en `https://showcase-negocios-sin-web-ten.vercel.app/demo/<slug>`.

## Privacidad de las muestras

- La portada no lista las demos, para que un negocio no vea las de otros.
- Todas las páginas llevan `noindex, nofollow` (meta robots y cabecera
  `X-Robots-Tag`) y `robots.txt` bloquea todo, para que no salgan en buscadores.
