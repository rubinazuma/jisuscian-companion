import { AnnouncementPopup } from '@/components/announcement-popup'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import { AuthProvider } from '@/components/auth-provider'
import { LangProvider } from '@/components/lang-provider'
import { getLang } from '@/lib/lang-server'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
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

const texts = {
  es: {
    title: 'JisuscianGames — Estudio indie de videojuegos en Bilbao',
    description:
      'JisuscianGames es un estudio independiente de videojuegos de Bilbao, Bizkaia. Desarrollamos SIGILLUM: Las Sombras de Dios, un survival horror y RPG histórico ambientado en la Peste Negra de 1348.',
    locale: 'es_ES',
  },
  en: {
    title: 'JisuscianGames — Indie game studio from Bilbao',
    description:
      'JisuscianGames is an independent game studio from Bilbao, Spain. We are making SIGILLUM: Las Sombras de Dios (The Shadows of God), a historical survival horror RPG set during the Black Death of 1348.',
    locale: 'en_GB',
  },
} as const

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export async function generateMetadata(): Promise<Metadata> {
  const { title, description, locale } = texts[await getLang()]
  return {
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
    locale,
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
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a09',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await getLang()
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`dark ${montserrat.variable} ${cormorant.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <LangProvider initial={lang}>
          <AuthProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <AnnouncementPopup />
          </AuthProvider>
        </LangProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
