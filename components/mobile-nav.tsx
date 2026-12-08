'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { useLang } from '@/components/lang-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { isActive, useTabs } from '@/components/site-nav'
import { cn } from '@/lib/utils'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const { user, openAuth, logout } = useAuth()

  // Abre el panel de acceso cuando el menú ya se ha cerrado (evita conflictos de foco).
  function authFromMenu(mode: 'login' | 'register') {
    setOpen(false)
    window.setTimeout(() => openAuth(mode), 250)
  }

  const pathname = usePathname()
  const tabs = useTabs()
  const { t } = useLang()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon-lg" className="lg:hidden" />}
      >
        <Menu />
        <span className="sr-only">{t('Abrir menú', 'Open menu')}</span>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            {t('Menú', 'Menu')}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {t('Navegación por las secciones de la página', 'Navigate the sections of the site')}
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Principal móvil" className="px-4">
          <ul className="flex flex-col divide-y border-y">
            {tabs.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block py-4 text-lg font-bold tracking-wide',
                    isActive(pathname, link.href) && 'text-brand',
                  )}
                >
                  {t(link.label, link.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-2 flex flex-col gap-3 px-4">
          {user ? (
            <>
              <p className="text-sm text-muted-foreground">
                {t('Sesión', 'Signed in')}: <span className="text-foreground">{user.name}</span>
                {user.role === 'admin' && ' · Admin'}
              </p>
              <Button
                variant="outline"
                size="lg"
                className="h-11"
                onClick={() => {
                  setOpen(false)
                  void logout()
                }}
              >
                {t('Salir', 'Sign out')}
              </Button>
            </>
          ) : (
            <>
              <Button size="lg" className="h-11" onClick={() => authFromMenu('register')}>
                {t('Crear cuenta', 'Create account')}
              </Button>
              <Button variant="outline" size="lg" className="h-11" onClick={() => authFromMenu('login')}>
                {t('Acceder', 'Sign in')}
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
