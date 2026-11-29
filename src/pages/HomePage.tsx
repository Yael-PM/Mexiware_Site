import { ArrowDown, ArrowUpRight, Asterisk, Blocks, Brush, ChartNoAxesCombined } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { SEO } from '../components/SEO'
import mexiwareLogo from '../assets/MEXIWARE.png'

const disciplines = [
  { name: 'Branding', href: '/branding', number: '01', icon: Brush, text: 'Haz que tu marca transmita el valor real de lo que ofreces.', problem: '¿Tu imagen ya no representa la calidad de tu negocio?' },
  { name: 'Software', href: '/software', number: '02', icon: Blocks, text: 'Quita fricción a la operación con tecnología pensada para tu equipo.', problem: '¿Tu equipo sigue repitiendo tareas o capturando datos varias veces?' },
  { name: 'Marketing', href: '/marketing', number: '03', icon: ChartNoAxesCombined, text: 'Conecta una estrategia comercial con las personas que quieres alcanzar.', problem: '¿Inviertes en difusión sin saber qué genera oportunidades?' },
]

export default function HomePage() {
  return (
    <main className="experience theme-software home-experience">
      <SEO page="home" />
      <Navbar active="" />
      <section className="home-hero" id="inicio">
        <div className="home-hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />MEXIWARE / CRECIMIENTO EMPRESARIAL</p>
          <h1>Haz crecer tu negocio con una estrategia <em>que sí conecta.</em></h1>
          <p className="home-lede">Alineamos la marca que presentas, la tecnología con la que operas y el marketing con el que llegas a tus clientes. Tres disciplinas, una dirección compartida: ayudar a tu empresa a crecer.</p>
          <div className="hero-actions"><a className="button-primary" href="#disciplinas">Encuentra por dónde empezar <ArrowDown size={16} /></a><a className="button-text" href="#contacto">Cuéntanos qué te frena <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="home-hero-art" aria-hidden="true"><div className="home-art-ring ring-a" /><div className="home-art-ring ring-b" /><div className="home-art-center"><span>M</span><small>CRECIMIENTO<br />CONECTADO</small></div><div className="home-art-node node-brand"><Brush size={19} /><span>IDENTIDAD</span></div><div className="home-art-node node-tech"><Blocks size={19} /><span>CAPACIDAD</span></div><div className="home-art-node node-growth"><ChartNoAxesCombined size={19} /><span>MERCADO</span></div><Asterisk className="home-art-spark" size={32} strokeWidth={1} /></div>
        <div className="home-hero-bottom"><span>ESTRATEGIA + CREATIVIDAD + INGENIERÍA</span><span>UNA EMPRESA, MUCHAS POSIBILIDADES <ArrowDown size={13} /></span></div>
      </section>

      <section className="home-intro"><p className="eyebrow"><span className="eyebrow-mark" />EL CRECIMIENTO NO OCURRE EN SILOS</p><div className="home-intro-grid"><h2>Tu empresa necesita que cada parte <em>avance en la misma dirección.</em></h2><p>Una marca confiable abre conversaciones. Una operación preparada puede responder. Una estrategia de marketing conecta ambas con el mercado. En MEXIWARE coordinamos estas capacidades según el reto real de tu negocio, y puedes contratar cada disciplina por separado.</p></div></section>

      <section className="home-disciplines" id="disciplinas"><div className="home-section-heading"><div><p className="eyebrow"><span className="eyebrow-mark" />TRES DISCIPLINAS. UN SOCIO ESTRATÉGICO.</p><h2>¿Qué está frenando<br /><em>tu siguiente etapa?</em></h2></div><p>Empieza por el desafío que hoy tiene más impacto. Diseñamos el siguiente paso contigo.</p></div><div className="home-discipline-grid">{disciplines.map(({ name, href, number, icon: Icon, text, problem }) => <Link to={href} className={`home-discipline-card card-${name.toLowerCase()}`} key={name}><div className="home-card-top"><span>{number} / MEXIWARE</span><Icon size={21} strokeWidth={1.5} /></div><h3>{name}</h3><p className="home-problem">{problem}</p><p className="home-card-text">{text}</p><span className="home-card-link">Explora {name}<ArrowUpRight size={16} /></span></Link>)}</div></section>

      <section className="home-contact" id="contacto"><p className="eyebrow"><span className="eyebrow-mark" />HABLEMOS DE TU NEGOCIO</p><div className="home-contact-row"><h2>No tienes que resolverlo <em>todo de una vez.</em></h2><div><p>Cuéntanos qué quieres mejorar y te ayudamos a identificar la disciplina adecuada o el primer paso para coordinar las tres.</p><a className="button-primary" href="#disciplinas">Cuéntanos qué te frena <ArrowUpRight size={17} /></a></div></div></section>
      <footer className="site-footer"><Link to="/" className="footer-logo"><img src={mexiwareLogo} alt="MEXIWARE" /></Link><span>Una compañía. Tres disciplinas. Una visión de crecimiento.</span><a href="#inicio">Volver arriba ↑</a><small>© {new Date().getFullYear()} MEXIWARE</small></footer>
    </main>
  )
}
