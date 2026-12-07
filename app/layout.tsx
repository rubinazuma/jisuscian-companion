import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { AuthProvider } from '@/components/auth-provider'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const title = 'JisuscianGames — Estudio indie de videojuegos en Bilbao'
const description =
  'JisuscianGames es un estudio independiente de videojuegos de Bilbao, Bizkaia. Desarrollamos SIGILLUM: Las Sombras de Dios, un survival horror y RPG histórico ambientado en la Peste Negra de 1348.'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  title,
  description,
  keywords: [
    'JisuscianGames',
    'estudio indie',
    'videojuegos',
    'Bilbao',
    'SIGILLUM: Las Sombras de Dios',
    'survival horror',
    'RPG histórico',
    'Unreal Engine 5',
  ],
  openGraph: {
    title,
    description,
    siteName: 'JisuscianGames',
    locale: 'es_ES',
    type: 'website',
    images: [
      {
        url: '/images/jisuscian-games-logo.jpg',
        width: 2752,
        height: 1536,
        alt: 'Logotipo de JisuscianGames',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@jisusciangames',
    images: ['/images/jisuscian-games-logo.jpg'],
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a09',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`dark ${montserrat.variable} ${cormorant.variable}`}
    >
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
