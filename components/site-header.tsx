import Image from 'next/image'
import { AuthMenu } from '@/components/auth-menu'
import { MobileNav } from '@/components/mobile-nav'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/lib/site'

const [contactLink] = navLinks.filter((link) => link.href === '#contacto')
const sectionLinks = navLinks.filter((link) => link !== contactLink)

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a
          href="#inicio"
          className="flex items-center gap-3"
          aria-label="JisuscianGames, ir al inicio"
        >
          <Image
            src="/images/jisuscian-games-mark.webp"
            alt=""
            width={603}
            height={480}
            className="h-8 w-auto"
            priority
          />
          <span className="text-sm font-extrabold tracking-[0.2em] uppercase">
            Jisuscian{' '}
            <span className="font-medium text-muted-foreground">Games</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <AuthMenu />
          <Button
            size="lg"
            className="hidden px-4 md:inline-flex"
            nativeButton={false}
            render={<a href={contactLink.href} />}
          >
            {contactLink.label}
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
