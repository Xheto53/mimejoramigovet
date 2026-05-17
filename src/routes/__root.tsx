import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Hospital Mi Mejor Amigo | Playa del Carmen',
      },
      {
        name: 'description',
        content:
          'Hospital Mi Mejor Amigo — veterinario en Playa del Carmen con urgencias 24/7, consulta, cirugía, vacunas y hospitalización para perros y gatos.',
      },
      {
        name: 'theme-color',
        content: '#0f766e',
      },
      {
        property: 'og:title',
        content: 'Hospital Mi Mejor Amigo | Playa del Carmen',
      },
      {
        property: 'og:description',
        content:
          'Urgencias 24/7, medicina interna, cirugía y prevención para mascotas en Playa del Carmen. Atención bilingüe.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:locale',
        content: 'es_MX',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
