import { motion } from 'framer-motion'
import { StarfieldCanvas } from './StarfieldCanvas'

/** Visual-only background layer for the landing hero. */
export function BackgroundHero() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <StarfieldCanvas />

      <motion.div
        animate={{
          x: ['-10%', '10%', '-10%'],
          y: ['-5%', '5%', '-5%'],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[10%] top-[-10%] h-[700px] w-[900px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/50 via-blue-800/20 to-transparent blur-[100px]"
      />

      <motion.div
        animate={{
          x: ['10%', '-10%', '10%'],
          y: ['5%', '-5%', '5%'],
          scale: [0.95, 1.08, 0.95],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-5%] top-[20%] h-[600px] w-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/35 via-blue-900/20 to-transparent blur-[110px]"
      />

      <div className="absolute top-1/2 left-1/2 h-[450px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/25 blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_40%,_#030308_98%)]" />
    </div>
  )
}
