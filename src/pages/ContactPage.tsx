import type { FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { SEO } from '../components/SEO'
import mexiwareLogo from '../assets/MEXIWARE.png'
import { useSendMail } from '../hooks/useSendMail'

export default function ContactPage() {
  const { loading, error, success, submit, reset } = useSendMail()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const target = event.currentTarget
    const form = new FormData(target)
    const sent = await submit({
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      subject: String(form.get('subject') ?? ''),
      message: String(form.get('message') ?? ''),
    })
    if (sent) target.reset()
  }

  return (
    <main className="experience theme-software">
      <SEO page="contact" />
      <Navbar active="" />
      <section className="contact-section" id="contacto">
        <div className="contact-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />HABLEMOS DE TU NEGOCIO</p>
          <h2>Cuéntanos qué quieres <em>hacer posible.</em></h2>
          <p>Déjanos un poco de contexto y el equipo de MEXIWARE se pondrá en contacto contigo para explorar el siguiente paso.</p>
          <div className="contact-note"><Mail size={17} /><span>Tu mensaje llega directamente a nuestro equipo.</span></div>
        </div>

        {success ? (
          <div className="form-success" role="status">
            <CheckCircle2 size={34} strokeWidth={1.5} />
            <h3>Mensaje enviado</h3>
            <p>Gracias por escribirnos. Recibimos tu mensaje y pronto nos pondremos en contacto.</p>
            <button className="button-text" type="button" onClick={reset}>Enviar otro mensaje <ArrowUpRight size={15} /></button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Nombre
              <input name="name" type="text" autoComplete="name" placeholder="Tu nombre" maxLength={120} required />
            </label>
            <label>Correo electrónico
              <input name="email" type="email" autoComplete="email" placeholder="tu@empresa.com" maxLength={254} required />
            </label>
            <label>Asunto
              <input name="subject" type="text" placeholder="¿En qué podemos ayudarte?" maxLength={180} required />
            </label>
            <label>Mensaje
              <textarea name="message" rows={5} placeholder="Cuéntanos un poco sobre tu proyecto o reto." maxLength={5000} required />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button-primary" type="submit" disabled={loading}>
              {loading ? 'Enviando…' : 'Enviar mensaje'} <ArrowUpRight size={16} />
            </button>
            <small>Usaremos tus datos únicamente para responder a tu mensaje.</small>
          </form>
        )}
      </section>
      <footer className="site-footer"><Link to="/" className="footer-logo"><img src={mexiwareLogo} alt="MEXIWARE" /></Link><span>Una compañía. Tres disciplinas. Una visión de crecimiento.</span><Link to="/">Volver al inicio ↑</Link><small>© {new Date().getFullYear()} MEXIWARE</small></footer>
    </main>
  )
}
