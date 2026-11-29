import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import mexiwareLogo from '../assets/MEXIWARE.png'

const disciplines = [
  { label: 'branding', href: '/branding' },
  { label: 'software', href: '/software' },
  { label: 'marketing', href: '/marketing' },
]

export function Navbar({ active }: { active: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-nav">
      <Link to="/" className="brand-lockup" aria-label="Mexiware, inicio"><img src={mexiwareLogo} alt="MEXIWARE" /></Link>
      <nav className={`discipline-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Disciplinas">
        {disciplines.map((item) => <Link key={item.label} to={item.href} aria-current={active === item.label ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
        <a className="mobile-contact" href="#contacto" onClick={() => setMenuOpen(false)}>Hablemos <ArrowUpRight size={15} /></a>
      </nav>
      <a className="nav-cta" href="#contacto">Hablar con MEXIWARE <ArrowUpRight size={15} /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
  )
}
