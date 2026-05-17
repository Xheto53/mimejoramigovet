# Hospital Mi Mejor Amigo

Sitio web para un hospital veterinario en Playa del Carmen. La pagina principal presenta servicios medicos, urgencias, hospitalizacion, informacion de ubicacion y accesos rapidos para llamar o agendar una cita.

## Tecnologias

- TanStack Start
- React 19
- TanStack Router
- Vite
- Tailwind CSS 4
- Lucide React
- Netlify

## Desarrollo local

Instala dependencias y levanta el servidor de desarrollo:

```bash
npm install
npm run dev
```

El proyecto tambien puede ejecutarse con Netlify Dev cuando se necesite emular el entorno de Netlify:

```bash
netlify dev
```

## Estructura principal

- `src/routes/index.tsx`: pagina principal del hospital veterinario.
- `src/routes/__root.tsx`: documento raiz, idioma y metadatos SEO.
- `src/styles.css`: estilos globales y sistema visual de la pagina.
- `public/`: recursos publicos servidos de forma estatica.

## Scripts

- `npm run dev`: inicia Vite en modo desarrollo.
- `npm run build`: genera la version de produccion.
