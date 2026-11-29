import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { Variants } from 'framer-motion'
import mexiwareLogo from '../assets/MEXIWARE.png'
import heroBgImage from '../assets/Hero_Back.jpeg'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 15 }
  }
}

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 70, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 70, damping: 20 })

  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex min-h-[90vh] max-w-[1440px] flex-col items-center justify-center px-6 pt-20 text-center overflow-hidden bg-[#030308]"
    >
      {/* --- FONDO DE IMAGEN HERO_BACK --- */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Imagen de fondo */}
        <img 
          src={heroBgImage} 
          alt="Hero Background" 
          className="h-full w-full object-cover object-center scale-105"
        />

        {/* Overlay oscuro para acentuar el contraste del texto */}
        

        {/* Viñeta para difuminar los bordes superior, inferior y laterales con el layout */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#030308_95%)]" />
      </div>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div 
          variants={itemVariants}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-950/50 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-blue-200 backdrop-blur-md shadow-[0_0_20px_rgba(37,99,235,0.2)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative h-2 w-2 rounded-full bg-blue-500"></span>
          </span>
          INNOVACIÓN SIN LÍMITES
        </motion.div>

        {/* Logo Grande con Parallax 3D */}
        <motion.div 
          variants={itemVariants} 
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className="flex justify-center w-full max-w-[340px] sm:max-w-[580px] md:max-w-[850px] lg:max-w-[1050px] my-2"
        >
          <img 
            src={mexiwareLogo} 
            alt="MEXIWARE" 
            className="w-full h-auto object-contain drop-shadow-[0_0_60px_rgba(37,99,235,0.45)] pointer-events-none"
          />
        </motion.div>

        {/* Descripción */}
        <motion.p 
          variants={itemVariants}
          className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-white/80 sm:text-xl drop-shadow-sm"
        >
          Desarrollo de software premium, automatizaciones y ecosistemas de Inteligencia Artificial para empresas que lideran el futuro digital.
        </motion.p>

        {/* Botones */}
        <motion.div 
          variants={itemVariants}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contacto"
            className="rounded-full bg-blue-600 px-8 py-3.5 text-xs font-semibold tracking-widest text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
          >
            INICIAR PROYECTO
          </a>
          <Link
            to="/servicios"
            className="rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-xs font-semibold tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20"
          >
            EXPLORAR SERVICIOS
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}