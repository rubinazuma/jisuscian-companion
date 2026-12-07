'use client'

import { type MouseEvent, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { navLinks } from '@/lib/site'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pendingHash = useRef<string | null>(null)
  const { user, openAuth, logout } = useAuth()

  // Abre el panel de acceso cuando el menú ya se ha cerrado (evita conflictos de foco).
  function authFromMenu(mode: 'login' | 'register') {
    setOpen(false)
    window.setTimeout(() => openAuth(mode), 250)
  }

  // The page is scroll-locked while the sheet is open, so the jump to the
  // section has to wait until the closing transition has finished.
  function closeAndGoTo(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault()
    pendingHash.current = hash
    setOpen(false)
  }

  function scrollToPendingSection(isOpen: boolean) {
    const hash = pendingHash.current
    if (isOpen || !hash) return
    pendingHash.current = null
    window.history.pushState(null, '', hash)
    document.querySelector(hash)?.scrollIntoView()
  }

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={scrollToPendingSection}
    >
      <SheetTrigger
        render={<Button variant="ghost" size="icon-lg" className="md:hidden" />}
      >
        <Menu />
        <span className="sr-only">Abrir menú</span>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            Menú
          </SheetTitle>
          <SheetDescription className="sr-only">
            Navegación por las secciones de la página
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Principal móvil" className="px-4">
          <ul className="flex flex-col divide-y border-y">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => closeAndGoTo(event, link.href)}
                  className="block py-4 text-lg font-bold tracking-wide"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-2 flex flex-col gap-3 px-4">
          {user ? (
            <>
              <p className="text-sm text-muted-foreground">
                Sesión: <span className="text-foreground">{user.name}</span>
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
                Salir
              </Button>
            </>
          ) : (
            <>
              <Button size="lg" className="h-11" onClick={() => authFromMenu('register')}>
                Crear cuenta
              </Button>
              <Button variant="outline" size="lg" className="h-11" onClick={() => authFromMenu('login')}>
                Acceder
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
