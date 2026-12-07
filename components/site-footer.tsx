import Image from 'next/image'
import Link from 'next/link'
import { navLinks } from '@/lib/site'

export function SiteFooter() {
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
            Estudio indie de videojuegos · Bilbao, Bizkaia
          </p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={`/${link.href}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/aviso-legal"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Aviso legal
              </Link>
            </li>
            <li>
              <Link
                href="/privacidad"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Privacidad
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
