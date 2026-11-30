import { type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Asterisk, Blocks, BrainCircuit, Brush, ChartNoAxesCombined, Code2, Layers3, Radio, Sparkles } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { SEO } from '../components/SEO'
import mexiwareLogo from '../assets/MEXIWARE.png'
import heroBackdrop from '../assets/Hero_Back.jpeg'
import { useSendMail } from '../hooks/useSendMail'

type Discipline = 'branding' | 'software' | 'marketing'

const experiences = {
  branding: {
    name: 'Branding', eyebrow: 'Identity · Perception · Character',
    title: <>Las marcas<br />no solo se ven.<br /><em>Se construyen.</em></>,
    description: 'Desarrollamos identidades y sistemas de marca que proyectan profesionalismo, diferencian tu negocio y construyen reconocimiento.',
    cta: 'Proyecta la confianza que tu marca merece', secondary: 'Conoce el enfoque',
    intro: 'Una marca clara cambia la forma en que tu empresa entra en la conversación.',
    introText: 'Alineamos estrategia, identidad y aplicaciones para que cada punto de contacto comunique el valor real de tu negocio.',
    services: ['Branding estratégico', 'Identidad corporativa', 'Naming y posicionamiento', 'Logotipo y sistema visual', 'Brandbooks y manuales', 'Material comercial'],
    tag: '01 / IDENTIDAD', visual: 'BRAND', motif: 'Marca con intención.',
  },
  software: {
    name: 'Software', eyebrow: 'Engineering · Intelligence · Possibility',
    title: <>Convertimos complejidad<br />en capacidad<br /><em>tecnológica.</em></>,
    description: 'Diseñamos y desarrollamos soluciones que optimizan operaciones, conectan sistemas y permiten que tu negocio evolucione.',
    cta: 'Deja de duplicar trabajo entre sistemas', secondary: 'Explora capacidades',
    intro: 'La tecnología debe hacer que el negocio avance con menos fricción.',
    introText: 'Construimos herramientas conectadas a tu operación: automatizan tareas, integran información y crean nuevas capacidades para crecer.',
    services: ['Desarrollo web y móvil', 'Sistemas empresariales', 'Software a medida y SaaS', 'Automatización de procesos', 'Integraciones y APIs', 'IA, Machine Learning y agentes'],
    tag: '02 / INGENIERÍA', visual: 'SYSTEMS', motif: 'Ideas en movimiento.',
  },
  marketing: {
    name: 'Marketing', eyebrow: 'Attention · Strategy · Growth',
    title: <>Tu negocio merece<br />ser visto.<br /><em>Y elegido.</em></>,
    description: 'Diseñamos estrategias que fortalecen tu posicionamiento, conectan con tu público y generan nuevas oportunidades comerciales.',
    cta: 'Deja de pagar campañas que no convierten', secondary: 'Descubre el enfoque',
    intro: 'La atención importa cuando conecta con una decisión de negocio.',
    introText: 'Combinamos posicionamiento, creatividad y adquisición para que tu empresa encuentre a su mercado y convierta interés en oportunidades.',
    services: ['Estrategia de marketing', 'Posicionamiento comercial', 'Campañas de adquisición', 'Publicidad digital', 'Contenido y dirección creativa', 'Estrategia de conversión'],
    tag: '03 / CRECIMIENTO', visual: 'ATTENTION', motif: 'Haz que cuente.',
  },
} as const

const servicePaths: Record<Discipline, string> = { branding: '/branding', software: '/software', marketing: '/marketing' }

export default function LandingPage() {
  const { pathname } = useLocation()
  const discipline: Discipline = pathname.startsWith('/branding') ? 'branding' : pathname.startsWith('/marketing') ? 'marketing' : 'software'
  const experience = experiences[discipline]
  const { loading, error, success, submit } = useSendMail()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const target = event.currentTarget
    const form = new FormData(target)
    const service = String(form.get('service') ?? '')
    const sent = await submit({
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      subject: `Consulta de ${experience.name}: ${service}`,
      message: String(form.get('message') ?? ''),
    })
    if (sent) target.reset()
  }

  return (
    <main className={`experience theme-${discipline}`}>
      <SEO page={discipline} />
      <Navbar active={discipline} />

      <section className="universe-hero" id="inicio">
        <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
        {discipline === 'software' && <img className="hero-backdrop" src={heroBackdrop} alt="" />}
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" />{experience.eyebrow}</p>
            <h1>{experience.title}</h1>
            <p className="hero-description">{experience.description}</p>
            <div className="hero-actions"><a className="button-primary" href="#contacto">{experience.cta}<ArrowUpRight size={17} /></a><a className="button-text" href="#enfoque">{experience.secondary}<ArrowDown size={15} /></a></div>
          </div>
          <div className="hero-art" aria-label={`${experience.name}: ${experience.motif}`}>
            {discipline === 'branding' && <div className="brand-art"><div className="brand-art-top"><span>MW / STUDIO</span><span>EST. 2024</span></div><div className="brand-monogram">M<span>.</span></div><div className="brand-art-bottom"><span>IDENTIDAD QUE<br />ABRE CAMINO</span><Asterisk size={30} strokeWidth={1} /><span>ESTRATEGIA<br />ANTES QUE FORMA</span></div></div>}
            {discipline === 'software' && <div className="software-art"><div className="software-glow" /><div className="software-ring ring-one" /><div className="software-ring ring-two" /><div className="software-core"><div className="core-grid"><Code2 size={48} strokeWidth={1.2} /><span>MW / SYSTEM</span></div></div><span className="float-label label-a"><Code2 size={15} /> SOFTWARE</span><span className="float-label label-b"><BrainCircuit size={15} /> INTELLIGENCE</span><span className="float-label label-c"><Layers3 size={15} /> SYSTEMS</span><span className="art-index">M / 02</span></div>}
            {discipline === 'marketing' && <div className="marketing-art"><div className="campaign-card campaign-back"><span>MAKE IT<br />MATTER</span><Asterisk size={35} /></div><div className="campaign-card campaign-front"><span className="campaign-overline">MEXIWARE / GROWTH</span><span className="campaign-type">MOVE<br /><i>FORWARD</i></span><div className="campaign-footer"><span>STRATEGY THAT<br />CREATES MOMENTUM</span><ArrowUpRight size={24} /></div></div><div className="marketing-sticker">GROW<br />WITH<br />INTENT</div><span className="art-index">M / 03</span></div>}
          </div>
        </div>
        <div className="hero-meta"><span>{experience.tag}</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>MX · GLOBAL</span></div>
      </section>

      <section className="discipline-intro" id="enfoque">
        <div className="section-index"><span>UNA CAPACIDAD MEXIWARE</span><span>0{Object.keys(experiences).indexOf(discipline) + 1} — 03</span></div>
        <div className="intro-grid"><h2>{experience.intro}</h2><div><p>{experience.introText}</p><a className="inline-link" href="#capacidades">Conoce lo que hacemos <ArrowUpRight size={16} /></a></div></div>
      </section>

      <section className="capabilities" id="capacidades">
        <div className="capabilities-heading"><div><p className="eyebrow"><span className="eyebrow-mark" />CAPACIDADES</p><h2>Lo que tu negocio<br /><em>necesita resolver.</em></h2></div><p>Elegimos el enfoque a partir de tus objetivos. Cada capacidad puede trabajar por sí sola o conectarse con las demás.</p></div>
        <div className="capability-list">{experience.services.map((service, index) => <article key={service} className="capability-row"><span className="capability-number">0{index + 1}</span><h3>{service}</h3><span className="capability-icon">{discipline === 'branding' ? <Brush /> : discipline === 'software' ? <Blocks /> : <ChartNoAxesCombined />}</span><ArrowUpRight className="row-arrow" /></article>)}</div>
      </section>

      <section className="connected-section">
        <div className="connected-heading"><p className="eyebrow"><span className="eyebrow-mark" />UNA COMPAÑÍA. TRES DISCIPLINAS.</p><h2>Tu negocio no necesita<br />esfuerzos aislados.<br /><em>Necesita una estrategia conectada.</em></h2><p>Unimos identidad, tecnología y crecimiento comercial para ayudar a las empresas a consolidarse y desarrollar su potencial. Tú eliges por dónde empezar.</p></div>
        <div className="discipline-map">{(['branding', 'software', 'marketing'] as Discipline[]).map((item, index) => <Link key={item} to={servicePaths[item]} className={`map-card map-${item}`}><span>0{index + 1} / MEXIWARE</span><strong>{item}</strong><small>{item === 'branding' ? 'Construye identidad y percepción.' : item === 'software' ? 'Crea capacidades para operar y escalar.' : 'Conecta tu negocio con su mercado.'}</small><ArrowUpRight size={18} /></Link>)}</div>
      </section>

      <section className="contact-section" id="contacto"><div className="contact-copy"><p className="eyebrow"><span className="eyebrow-mark" />EL SIGUIENTE PASO</p><h2>¿Qué quieres<br /><em>mejorar?</em></h2><p>Cuéntanos qué está buscando tu empresa. Si aún no sabes qué servicio necesitas, podemos ayudarte a encontrar el punto de partida.</p><div className="contact-note"><Sparkles size={17} /><span>Una conversación para entender el negocio y definir prioridades.</span></div></div>
        {success ? <div className="contact-form form-success" role="status"><Radio size={24} /><h3>Gracias por contarnos.</h3><p>Recibimos tu mensaje y pronto nos pondremos en contacto.</p></div> : <form className="contact-form" onSubmit={handleSubmit}>
            <label>Tu nombre<input name="name" required placeholder="Nombre y apellido" /></label><label>Correo de trabajo<input name="email" type="email" required placeholder="nombre@empresa.com" /></label><label>¿En qué podemos ayudarte?<select name="service" defaultValue={discipline}><option value="branding">Branding e identidad</option><option value="software">Software y tecnología</option><option value="marketing">Marketing y crecimiento</option><option value="orientacion">No sé por dónde empezar</option></select></label><label>Cuéntanos un poco más<textarea name="message" rows={3} required placeholder="¿Qué quieres mejorar en tu negocio?" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="button-primary" disabled={loading}>{loading ? 'Enviando…' : 'Enviar consulta'} <ArrowUpRight size={17} /></button><small>Usaremos estos datos únicamente para dar seguimiento a tu consulta.</small>
          </form>}
      </section>
      <footer className="site-footer"><Link to="/" className="footer-logo"><img src={mexiwareLogo} alt="MEXIWARE" /></Link><span>Una compañía. Tres disciplinas. Una visión de crecimiento.</span><a href="#inicio">Volver arriba ↑</a><small>© {new Date().getFullYear()} MEXIWARE</small></footer>
    </main>
  )
}
