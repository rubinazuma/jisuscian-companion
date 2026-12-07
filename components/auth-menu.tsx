'use client'

import { useAuth } from '@/components/auth-provider'
import { Button } from '@/components/ui/button'

export function AuthMenu() {
  const { user, ready, openAuth, logout } = useAuth()
  if (!ready) return <div className="hidden h-9 w-20 md:block" aria-hidden="true" />

  return (
    <div className="hidden items-center gap-1 md:flex">
      {user ? (
        <>
          <span className="hidden max-w-40 truncate text-sm text-muted-foreground lg:inline">
            {user.name}
            {user.role === 'admin' && ' · Admin'}
          </span>
          <Button variant="ghost" size="lg" className="px-3" onClick={() => void logout()}>
            Salir
          </Button>
        </>
      ) : (
        <Button variant="ghost" size="lg" className="px-3" onClick={() => openAuth('login')}>
          Acceder
        </Button>
      )}
    </div>
  )
}
