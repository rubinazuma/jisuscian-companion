import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { legal, links } from '@/lib/site'

export const metadata: Metadata = { title: 'Política de privacidad — JisuscianGames' }

export default function Page() {
  return (
    <LegalPage title="Política de privacidad" updated="7 de diciembre de 2026">
      <h2>Responsable</h2>
      <p>
        {legal.holder ? <><strong>{legal.holder}</strong>{legal.taxId ? ` (${legal.taxId})` : ''}, </> : null}
        estudio JisuscianGames, Bilbao (Bizkaia). Contacto:{' '}
        <a href={`mailto:${links.email}`}>{links.email}</a>.
      </p>

      <h2>Qué datos recogemos y para qué</h2>
      <ul>
        <li><strong>Al crear una cuenta:</strong> correo electrónico, nombre de usuario (opcional) y una contraseña que se guarda cifrada (nunca en texto plano). Finalidad: gestionar tu cuenta y enviarte novedades de SIGILLUM y del estudio.</li>
        <li><strong>Si nos escribes:</strong> tu correo y el contenido del mensaje, para responderte.</li>
        <li><strong>Estadísticas:</strong> usamos Vercel Analytics, que mide visitas de forma agregada y sin cookies ni identificación personal.</li>
      </ul>

      <h2>Base legal</h2>
      <p>Tu consentimiento (art. 6.1.a RGPD), que das al marcar la casilla al registrarte y puedes retirar en cualquier momento.</p>

      <h2>Conservación</h2>
      <p>Mientras mantengas tu cuenta. Si pides su eliminación, borraremos tus datos salvo obligación legal de conservarlos.</p>

      <h2>Destinatarios</h2>
      <p>No vendemos ni cedemos tus datos. Se alojan con proveedores de infraestructura (Vercel, Upstash y Resend, este último para el envío de correos) que actúan como encargados del tratamiento y pueden tratar datos fuera del Espacio Económico Europeo con las garantías previstas en el RGPD.</p>

      <h2>Cookies</h2>
      <p>Solo usamos una cookie técnica de sesión (<code>jg_session</code>), necesaria para mantener tu sesión iniciada. No usamos cookies de publicidad ni de seguimiento. Los vídeos de YouTube incrustados pueden instalar cookies propias de Google al reproducirlos.</p>

      <h2>Darte de baja</h2>
      <p>Cada correo de novedades incluye un enlace para dejar de recibirlos. También puedes pedirlo escribiendo a <a href={`mailto:${links.email}`}>{links.email}</a>.</p>

      <h2>Tus derechos</h2>
      <p>Puedes solicitar acceso, rectificación, supresión, limitación, oposición y portabilidad escribiendo a <a href={`mailto:${links.email}`}>{links.email}</a>. Si consideras que no tratamos bien tus datos, puedes reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">Agencia Española de Protección de Datos</a>.</p>
    </LegalPage>
  )
}
