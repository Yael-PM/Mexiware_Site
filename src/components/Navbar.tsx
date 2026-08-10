const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Departamentos', href: '#departamentos' },
  { label: 'Sectores', href: '#sectores' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  return (
    <header className="relative z-30 mx-auto mt-6 flex w-[calc(100%-2rem)] max-w-[1440px] items-center justify-between rounded-full border border-white/5 bg-white/[0.03] px-6 py-4 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-white/10 sm:w-[calc(100%-4rem)] lg:w-[calc(100%-6rem)]">
      
      {/* Reflejo de luz sutil sobre la navbar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/5 to-transparent" />
      
      <a href="#inicio" aria-label="Mexiware inicio" className="relative z-10 flex items-center font-bold tracking-[0.2em] text-white">
        MEXI<span className="text-blue-400">WARE</span>
      </a>
      
      <nav className="relative z-10 hidden items-center gap-8 text-[11px] font-bold tracking-[0.2em] text-white/50 xl:flex 2xl:gap-10">
        {navItems.map((item) => (
          <a className="transition-all duration-300 hover:text-white hover:text-shadow-glow" href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>
      
      <a
        href="#contacto"
        className="relative z-10 rounded-full border border-blue-500/30 bg-blue-600/10 px-6 py-2.5 text-[11px] font-bold tracking-[0.2em] text-white transition-all duration-300 hover:bg-blue-600/20 hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(37,99,235,0.2)]"
      >
        AGENDAR DEMO
      </a>
    </header>
  )
}