import Image from 'next/image'
import Link from 'next/link'
import { getT } from '@/lib/lang-server'
import { navLinks } from '@/lib/site'

export async function SiteFooter() {
  const { t } = await getT()
  const linkClass = 'text-sm text-muted-foreground transition-colors hover:text-foreground'
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/images/jisuscian-games-mark.webp"
            alt=""
            width={603}
            height={480}
            className="h-10 w-auto"
          />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              © {new Date().getFullYear()} JisuscianGames
            </span>
            <br />
            {t('Estudio indie de videojuegos · Bilbao, Bizkaia', 'Indie game studio · Bilbao, Biscay')}
          </p>
        </div>
        <nav aria-label={t('Pie de página', 'Footer')}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {t(link.label, link.en)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/aviso-legal" className={linkClass}>
                {t('Aviso legal', 'Legal notice')}
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className={linkClass}>
                {t('Privacidad', 'Privacy')}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
