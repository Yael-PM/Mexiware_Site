import React from 'react'
import { Navbar } from '../components/Navbar'
import { Link } from 'react-router-dom'
import { ServiceBentoCard } from '../components/ServiceBentoCard'

// --- Importación de Iconos desde lucide-react ---
import {
  Globe,
  Server,
  Cloud,
  Briefcase,
  GraduationCap,
  Bot,
  Smartphone,
  Brain,
  Webhook
} from 'lucide-react'

function DepartmentCard({ title, subtitle, description }: { title: string; subtitle: string; description: string }) {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent p-10 text-center transition-all duration-500 hover:border-blue-500/30 hover:bg-[#0c0c16]">
      <h4 className="text-[10px] font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">{subtitle}</h4>
      <h3 className="text-2xl font-bold tracking-wider text-white mb-4">{title}</h3>
      <p className="text-sm leading-relaxed text-white/50">{description}</p>
      <div className="absolute -bottom-10 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-blue-600/30 blur-[40px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  )
}

// --- Vista Principal de la Landing Page ---
export default function LandingPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#030308] text-white selection:bg-blue-600/40" id="inicio">
      
      {/* --- FONDOS DE LUZ --- */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[800px] w-[1400px] -translate-x-1/2 -translate-y-[20%] rounded-full bg-blue-600/20 blur-[180px]" />
        <div className="absolute -left-20 top-[30%] h-[600px] w-[600px] bg-blue-900/15 blur-[160px] rounded-full" />
        <div className="absolute -right-20 top-[60%] h-[600px] w-[600px] bg-indigo-900/20 blur-[160px] rounded-full" />
      </div>

      <div className="relative z-10">
        <Navbar />
        
        {/* --- 1. HERO SECTION --- */}
        <section className="relative mx-auto flex min-h-[85vh] max-w-[1440px] flex-col items-center justify-center px-6 pt-20 text-center">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-900/20 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-blue-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute animate-ping rounded-full bg-blue-400 h-full w-full opacity-75"></span>
              <span className="relative rounded-full bg-blue-500 h-2 w-2"></span>
            </span>
            INNOVACIÓN SIN LÍMITES
          </div>
          <h1 className="text-[clamp(3.5rem,10vw,8.5rem)] font-black leading-[0.85] tracking-tight text-white drop-shadow-[0_0_50px_rgba(37,99,235,0.3)]">
            MEXI<span className="text-white/80">WARE</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/60 sm:text-xl">
            Desarrollo de software premium, automatizaciones y ecosistemas de Inteligencia Artificial para empresas que lideran el futuro digital.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="#contacto" className="rounded-full bg-blue-600 px-8 py-3.5 text-xs font-semibold tracking-widest text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              INICIAR PROYECTO
            </a>
            <Link to="/servicios" className="rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-xs font-semibold tracking-widest text-white backdrop-blur-sm transition-all hover:bg-white/10">
              EXPLORAR SERVICIOS
            </Link>
          </div>
        </section>

        {/* --- 2. CARRUSEL INFINITO --- */}
        <section className="relative border-y border-white/10 bg-[#080812]/80 py-12 backdrop-blur-sm overflow-hidden">
          <div className="flex whitespace-nowrap animate-[scroll_30s_linear_infinite] items-center gap-24 px-12 opacity-60 grayscale hover:grayscale-0 hover:opacity-100">
            {[...Array(3)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="text-2xl font-bold tracking-widest text-white">CDE</span>
                <span className="text-2xl font-bold tracking-widest text-white">Amata</span>
                <span className="text-2xl font-bold tracking-widest text-white">INNOVATION</span>
                <span className="text-2xl font-bold tracking-widest text-white">TRAINING</span>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* --- 3. SECCIÓN SERVICIOS (9 ITEMS BENTO GRID) --- */}
        <section id="servicios" className="relative mx-auto w-full max-w-[1200px] px-6 py-32">
          <div className="mb-16 text-center md:text-left">
            <h4 className="text-[11px] font-bold tracking-[0.4em] text-blue-400 uppercase mb-3">Soluciones Globales</h4>
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Nuestros Servicios</h2>
            <p className="mt-4 max-w-xl text-sm text-white/50">Ingeniería de software de vanguardia adaptada a la era de la inteligencia artificial autónoma.</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceBentoCard 
              title="Creación de Páginas Web" 
              text="Sitios modernos de alto impacto, ultra rápidos, responsivos y con SEO optimizado desde el código base." 
              icon={<Globe className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Creación de Sistemas Completos" 
              text="Arquitecturas robustas a medida (ERP, CRM) diseñadas para soportar altas cargas de transacciones." 
              icon={<Server className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Productos SaaS" 
              text="Diseño y desarrollo de plataformas de Software como Servicio listas para monetizar y escalar en la nube." 
              icon={<Cloud className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Consultoría" 
              text="Auditorías técnicas exhaustivas, optimización de infraestructura y planeación tecnológica corporativa." 
              icon={<Briefcase className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Capacitación" 
              text="Formación técnica de alto nivel para equipos de desarrollo orientada a tecnologías emergentes." 
              icon={<GraduationCap className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Agents as a Service" 
              text="Despliegue de agentes autónomos inteligentes capaces de resolver tareas complejas e interactuar con humanos." 
              icon={<Bot className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Desarrollo Móvil" 
              text="Aplicaciones móviles nativas e híbridas de alto rendimiento con experiencias de usuario impecables." 
              icon={<Smartphone className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Integración ML, IA y Agentes" 
              text="Incorporación de Machine Learning y modelos masivos (LLMs) directamente en tus flujos operativos." 
              icon={<Brain className="h-6 w-6 text-blue-400" />} 
            />
            <ServiceBentoCard 
              title="Integración con APIs" 
              text="Interconexión fluida y segura entre cualquier software, pasarela de pago o sistema de terceros." 
              icon={<Webhook className="h-6 w-6 text-blue-400" />} 
            />
          </div>
        </section>

        {/* --- 4. SECCIÓN DEPARTAMENTOS --- */}
        <section id="departamentos" className="relative border-t border-white/5 bg-[#05050d] py-32">
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div className="mb-16 text-center">
              <h4 className="text-[11px] font-bold tracking-[0.4em] text-blue-400 uppercase mb-3">Estructura Organizacional</h4>
              <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Nuestros Departamentos</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <DepartmentCard 
                title="Mexiware Solutions" 
                subtitle="División de Consultoría" 
                description="Expertos enfocados en guiar la transformación digital de tu negocio a través de auditorías de sistemas, optimización de recursos en la nube y planeamiento estratégico." 
              />
              <DepartmentCard 
                title="Mexiware Innovation" 
                subtitle="División I + D" 
                description="El laboratorio donde creamos el mañana. Investigación aplicada en tecnologías emergentes, Web3 y prototipado rápido de arquitecturas de software disruptivas." 
              />
              <DepartmentCard 
                title="Mexiware AI" 
                subtitle="División de Inteligencia Artificial" 
                description="Ingeniería avanzada de datos, entrenamiento de modelos predictivos y creación e integración de Agentes Autónomos Inteligentes (AaaS) para automatización extrema." 
              />
              <DepartmentCard 
                title="Mexiware Training" 
                subtitle="Capacitación Profesional" 
                description="Programas in-company de nivel senior para formar y actualizar equipos tecnológicos en metodologías ágiles, stacks modernos de programación e IA." 
              />
            </div>
          </div>
        </section>

        {/* --- 5. SECCIÓN CONTACTO --- */}
        <section id="contacto" className="relative mx-auto w-full max-w-[1200px] px-6 py-32">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.4em] text-blue-400 uppercase mb-3">Comienza hoy</h4>
              <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Hablemos de tu próximo gran paso.</h2>
              <p className="mt-6 text-base text-white/60 leading-relaxed">
                ¿Tienes una idea SaaS, necesitas integrar inteligencia artificial o requieres una consultoría de sistemas? Escríbenos y nuestro equipo senior se pondrá en contacto contigo.
              </p>
              
              <div className="mt-10 space-y-4 text-sm text-white/50">
                <div className="flex items-center gap-4">
                  <span className="text-blue-400">⚡</span>
                  <span>Respuestas en menos de 24 horas laborables.</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-blue-400">🌐</span>
                  <span>Soporte e ingeniería remota global.</span>
                </div>
              </div>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="rounded-[2rem] border border-white/5 bg-[#0a0a12] p-8 md:p-10 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">Nombre Completo</label>
                <input type="text" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">Correo Electrónico</label>
                <input type="email" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50" placeholder="john@company.com" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">Mensaje / Requerimiento</label>
                <textarea rows={4} className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/50" placeholder="Cuéntanos sobre tu proyecto o servicio de interés..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-xl bg-blue-600 py-4 text-xs font-bold tracking-widest text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                ENVIAR MENSAJE VIA RADAR
              </button>
            </form>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="border-t border-white/5 bg-[#020205] py-12 text-center text-[10px] tracking-[0.2em] text-white/30">
          © {new Date().getFullYear()} MEXIWARE CO. TODOS LOS DERECHOS RESERVADOS.
        </footer>
      </div>
    </main>
  )
}