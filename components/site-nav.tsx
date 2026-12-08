'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/components/auth-provider'
import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/site'

export function useTabs() {
  const { user } = useAuth()
  if (user?.role === 'admin') return [...navLinks, { label: 'Admin', en: 'Admin', href: '/admin' } as const]
  if (user) return [...navLinks, { label: 'Mi perfil', en: 'My profile', href: '/perfil' } as const]
  return navLinks
}

export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function SiteNav() {
  const pathname = usePathname()
  const tabs = useTabs()
  const { t } = useLang()

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {tabs.map((tab) => {
          const active = isActive(pathname, tab.href)
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative block px-3 py-5 text-sm font-medium transition-colors',
                  active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:bg-brand after:transition-transform after:duration-300 after:content-['']",
                  active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                )}
              >
                {t(tab.label, tab.en)}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
