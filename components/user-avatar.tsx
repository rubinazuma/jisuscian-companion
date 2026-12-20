import { avatars, DEFAULT_AVATAR_COLOR } from '@/lib/avatars'
import { cn } from '@/lib/utils'

/** Foto de perfil: recorte con fondo transparente sobre el color elegido; si no hay foto, la inicial. */
export function UserAvatar({
  avatar,
  color,
  name,
  className,
}: {
  avatar?: string
  color?: string
  name: string
  className?: string
}) {
  const a = avatars.find((x) => x.id === avatar)
  return (
    <div
      className={cn('relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/20', className)}
      style={{ backgroundColor: color || DEFAULT_AVATAR_COLOR }}
    >
      {a ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.src} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <span className="font-serif text-2xl font-semibold text-white">{name.slice(0, 1).toUpperCase()}</span>
      )}
    </div>
  )
}
