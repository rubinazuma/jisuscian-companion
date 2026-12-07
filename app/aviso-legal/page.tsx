import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { legal, links } from '@/lib/site'

export const metadata: Metadata = { title: 'Aviso legal — JisuscianGames' }

export default function Page() {
  return (
    <LegalPage title="Aviso legal" updated="7 de diciembre de 2026">
      <h2>Titular del sitio</h2>
      <ul>
        <li><strong>Estudio:</strong> JisuscianGames</li>
        {legal.holder && <li><strong>Titular:</strong> {legal.holder}</li>}
        {legal.taxId && <li><strong>NIF/CIF:</strong> {legal.taxId}</li>}
        <li><strong>Domicilio:</strong> {legal.address || 'Bilbao, Bizkaia (España)'}</li>
        <li><strong>Correo:</strong> <a href={`mailto:${links.email}`}>{links.email}</a></li>
      </ul>

      <h2>Propiedad intelectual</h2>
      <p>Los textos, imágenes, logotipos, música y demás contenidos de SIGILLUM: Las Sombras de Dios y de este sitio pertenecen a JisuscianGames, salvo indicación contraria. Queda prohibida su reproducción o uso comercial sin autorización expresa.</p>

      <h2>Responsabilidad</h2>
      <p>El juego se encuentra en desarrollo (pre-alfa) y la información de la web puede cambiar sin previo aviso. No nos hacemos responsables del contenido de los sitios enlazados de terceros.</p>

      <h2>Legislación</h2>
      <p>Este sitio se rige por la legislación española. Consulta también nuestra <a href="/privacidad">política de privacidad</a>.</p>
    </LegalPage>
  )
}
