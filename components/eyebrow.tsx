import { cn } from '@/lib/utils'

export function Eyebrow({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase',
        className,
      )}
    >
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {children}
    </p>
  )
}
