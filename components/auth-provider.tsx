'use client'

import { useLang } from '@/components/lang-provider'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

export type SessionUser = { role: 'admin' | 'user'; name: string; email?: string }
type Mode = 'login' | 'register'

type AuthContextValue = {
  user: SessionUser | null
  ready: boolean
  openAuth: (mode?: Mode) => void
  logout: () => Promise<void>
  /** Vuelve a leer la sesión (p. ej. tras cambiar el nombre). */
  refresh: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

async function post(url: string, body?: unknown) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error ?? 'Ha ocurrido un error. Inténtalo de nuevo.')
  return data
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('login')

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setReady(true))
  }, [])

  const openAuth = useCallback((m: Mode = 'login') => {
    setMode(m)
    setOpen(true)
  }, [])

  const logout = useCallback(async () => {
    await post('/api/auth/logout').catch(() => undefined)
    setUser(null)
  }, [])

  const refresh = useCallback(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => undefined)
  }, [])

  const value = useMemo(() => ({ user, ready, openAuth, logout, refresh }), [user, ready, openAuth, logout, refresh])

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthSheet
        open={open}
        mode={mode}
        onModeChange={setMode}
        onOpenChange={setOpen}
        onSuccess={(u) => {
          setUser(u)
          setOpen(false)
        }}
      />
    </AuthContext.Provider>
  )
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  )
}

function AuthSheet({
  open,
  mode,
  onModeChange,
  onOpenChange,
  onSuccess,
}: {
  open: boolean
  mode: Mode
  onModeChange: (m: Mode) => void
  onOpenChange: (o: boolean) => void
  onSuccess: (u: SessionUser) => void
}) {
  const { t } = useLang()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [consent, setConsent] = useState(false)

  useEffect(() => {
    if (open) setError('')
  }, [open, mode])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const data =
        mode === 'login'
          ? await post('/api/auth/login', {
              identifier: form.get('identifier'),
              password: form.get('password'),
            })
          : await post('/api/auth/register', {
              name: form.get('name'),
              email: form.get('email'),
              password: form.get('password'),
              consent,
            })
      onSuccess(data.user)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ha ocurrido un error.')
    } finally {
      setBusy(false)
    }
  }

  const tab = (m: Mode, label: string) => (
    <button
      type="button"
      onClick={() => onModeChange(m)}
      aria-pressed={mode === m}
      className={cn(
        'flex-1 border-b-2 py-2 text-sm font-semibold transition-colors',
        mode === m
          ? 'border-brand text-foreground'
          : 'border-transparent text-muted-foreground hover:text-foreground',
      )}
    >
      {label}
    </button>
  )

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className="text-xs font-semibold tracking-[0.3em] text-muted-foreground uppercase">
            {mode === 'login' ? t('Acceder', 'Sign in') : t('Crear cuenta', 'Create account')}
          </SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            {mode === 'login'
              ? t('Entra con tu correo electrónico y tu contraseña.', 'Sign in with your email and password.')
              : t('Regístrate con tu correo para seguir las novedades de SIGILLUM.', 'Sign up with your email to follow SIGILLUM news.')}
          </SheetDescription>
        </SheetHeader>

        <div className="flex gap-2 px-4">
          {tab('login', t('Acceder', 'Sign in'))}
          {tab('register', t('Crear cuenta', 'Create account'))}
        </div>

        {mode === 'register' && (
          <p className="mx-4 rounded-md border border-brand/40 bg-brand/10 px-3 py-2 text-sm">
            {t(
              'Al crear tu cuenta recibes automáticamente el Pack de Bienvenida: Senda del Errante (caballo Snowcap y Espada del Errante).',
              'Create your account and automatically get the Welcome Pack: Path of the Wanderer (Snowcap horse and Wanderer’s Sword).',
            )}
          </p>
        )}

        <form onSubmit={submit} className="flex flex-col gap-4 px-4 pb-6" noValidate>
          {mode === 'register' && (
            <Field label={t('Nombre (opcional)', 'Name (optional)')}>
              <Input name="name" autoComplete="nickname" maxLength={60} />
            </Field>
          )}
          {mode === 'login' ? (
            <Field label={t('Correo electrónico', 'Email')}>
              <Input name="identifier" autoComplete="username" required />
            </Field>
          ) : (
            <Field label={t('Correo electrónico', 'Email')}>
              <Input name="email" type="email" autoComplete="email" required />
            </Field>
          )}
          <Field label={t('Contraseña', 'Password')} hint={mode === 'register' ? t('Mínimo 8 caracteres.', 'At least 8 characters.') : undefined}>
            <Input
              name="password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              minLength={mode === 'register' ? 8 : undefined}
              required
            />
          </Field>

          {mode === 'register' && (
            <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-[var(--brand)]"
              />
              <span>
                {t(
                  'Acepto que JisuscianGames guarde mi correo para crear mi cuenta y enviarme novedades del juego, según la ',
                  'I agree that JisuscianGames stores my email to create my account and send me game news, according to the ',
                )}
                <a href="/privacidad" target="_blank" rel="noopener" className="underline">
                  {t('política de privacidad', 'privacy policy')}
                </a>
                {t(' (en castellano).', ' (in Spanish).')}
              </span>
            </label>
          )}

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="h-11" disabled={busy}>
            {busy ? t('Un momento…', 'One moment…') : mode === 'login' ? t('Acceder', 'Sign in') : t('Crear cuenta', 'Create account')}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  )
}
