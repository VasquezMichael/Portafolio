import './globals.css';

export const metadata = {
  metadataBase: new URL('https://michael-web.netlify.app'),
  title: 'Michael Vasquez | Backend y análisis funcional',
  description: 'Portafolio de Michael Vasquez: desarrollo backend, integraciones y validación funcional. La Plata, Buenos Aires, Argentina.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    title: 'Michael Vasquez | Backend y análisis funcional',
    description: 'Del proceso al código: proyectos de backend, integraciones y validación funcional.',
    images: [{ url: '/portfolio-card.svg', width: 1200, height: 630, alt: 'Michael Vasquez: backend y análisis funcional' }],
  },
};

export default function RootLayout({ children }) {
  return <html lang="es-AR"><body>{children}</body></html>;
}
