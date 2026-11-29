import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  alpha: number
  targetAlpha: number
  speed: number
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let stars: Star[] = []
    const numStars = 80 // Cantidad equilibrada para un look sobrio

    // Ajustar el canvas al tamaño de la pantalla
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    // Inicializar las partículas
    const initStars = () => {
      stars = []
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5, // Tamaños muy sutiles entre 0.5px y 2px
          alpha: Math.random(),
          targetAlpha: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.01 + 0.005 // Velocidad de parpadeo
        })
      }
    }

    // Dibujar y animar fotograma por fotograma
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        // Animación suave de titileo (twinkle)
        star.alpha += (star.targetAlpha - star.alpha) * star.speed
        if (Math.abs(star.targetAlpha - star.alpha) < 0.01) {
          star.targetAlpha = Math.random() * 0.8 + 0.2
        }

        // Movimiento flotante sutil hacia arriba
        star.y -= star.speed * 15
        if (star.y < 0) {
          star.y = canvas.height
          star.x = Math.random() * canvas.width
        }

        // Renderizado en canvas
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(186, 210, 255, ${star.alpha})` // Tono azul pastel sutil
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()
    render()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 -z-5 h-full w-full opacity-60"
    />
  )
}
