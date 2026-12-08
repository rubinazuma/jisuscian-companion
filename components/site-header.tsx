import Image from 'next/image'
import Link from 'next/link'
import { AuthMenu } from '@/components/auth-menu'
import { LangSwitch } from '@/components/lang-switch'
import { MobileNav } from '@/components/mobile-nav'
import { SiteNav } from '@/components/site-nav'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="JisuscianGames, ir al inicio">
          <Image
            src="/images/jisuscian-games-mark.webp"
            alt=""
            width={603}
            height={480}
            className="h-8 w-auto"
            priority
          />
          <span className="text-sm font-extrabold tracking-[0.2em] uppercase">
            Jisuscian <span className="font-medium text-muted-foreground">Games</span>
          </span>
        </Link>

        <SiteNav />

        <div className="flex items-center gap-2">
          <LangSwitch />
          <AuthMenu />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
