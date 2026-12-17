'use client'

import { useCallback, useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { useLang } from '@/components/lang-provider'
import { Button } from '@/components/ui/button'

const KEY = 'jg_pack_popup_seen'

/** Aviso para visitantes sin cuenta: invita a registrarse para recibir el Pack de Bienvenida. */
export function WelcomePackPopup() {
  const { user, ready, openAuth } = useAuth()
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!ready || user) return
    let seen = false
    try {
      seen = sessionStorage.getItem(KEY) === '1'
    } catch {}
    if (seen) return
    const id = window.setTimeout(() => setOpen(true), 700)
    return () => window.clearTimeout(id)
  }, [ready, user])

  const close = useCallback(() => {
    setOpen(false)
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  if (!open || user) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pack-popup-title"
        className="page-in relative w-full max-w-2xl overflow-hidden rounded-xl border bg-card shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label={t('Cerrar', 'Close')}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/rewards/welcome-pack.webp"
          alt={t(
            'Pack de Bienvenida: Senda del Errante, con un caballo Snowcap y la Espada del Errante',
            'Welcome Pack: Path of the Wanderer, with a Snowcap horse and the Wanderer’s Sword',
          )}
          className="w-full"
        />
        <div className="flex flex-col gap-4 p-6">
          <h2 id="pack-popup-title" className="font-serif text-2xl font-semibold">
            {t('Regístrate y consigue el Pack de Bienvenida', 'Sign up and get the Welcome Pack')}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t(
              'Crea tu cuenta gratuita (disponible hasta el 8 de diciembre de 2028) y se vincula automáticamente a tu perfil: caballo exclusivo con pelaje Snowcap y Espada del Errante con grabado exclusivo. Canjeable en el lanzamiento.',
              'Create your free account (available until 8 December 2028) and it is linked to your profile automatically: an exclusive Snowcap coat horse and the Wanderer’s Sword with custom engraving. Redeemable at launch.',
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-11 px-5"
              onClick={() => {
                close()
                openAuth('register')
              }}
            >
              {t('Crear cuenta gratis', 'Create free account')}
            </Button>
            <Button size="lg" variant="ghost" className="h-11 px-5" onClick={close}>
              {t('Ahora no', 'Not now')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
