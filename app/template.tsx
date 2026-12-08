/** Se vuelve a montar en cada cambio de pestaña, lo que dispara la animación de entrada. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>
}
