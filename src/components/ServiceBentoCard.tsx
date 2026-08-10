import React, { useRef, useState } from 'react';
import type { MouseEvent } from 'react';

interface ServiceCardProps {
  title: string;
  text: string;
  icon: React.ReactNode;
}

export function ServiceBentoCard({ title, text, icon }: ServiceCardProps) {
  // 1. Referencia al elemento HTML para calcular dimensiones
  const cardRef = useRef<HTMLDivElement>(null);

  // 2. Estado para almacenar los valores de rotación dinámicos
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // 3. Función que calcula la inclinación basada en la posición del mouse
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    // Obtener las dimensiones y posición de la carta en la pantalla
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    // Calcular la posición del mouse RELATIVA dentro de la carta (0 a width/height)
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Encontrar el punto central de la carta
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calcular la intensidad de la rotación.
    // Un valor más alto (ej. / 20) suaviza el movimiento.
    // Un valor más bajo (ej. / 10) lo hace más agresivo.
    const rotationIntensity = 15;

    // Calcular grados de rotación (X e Y se invierten para el efecto 3D correcto)
    const rotateX = (centerY - y) / rotationIntensity;
    const rotateY = (x - centerX) / rotationIntensity;

    setRotate({ x: rotateX, y: rotateY });
  };

  // 4. Función para resetear la inclinación cuando el mouse sale
  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    // CONTENEDOR PERSPECTIVA: Necesario para que el efecto 3D sea visible
    <div className="[perspective:1000px]">
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        // NUEVAS CLASES: cursor-pointer, transition-transform (suave), y GPU acceleration
        className="group cursor-pointer relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0c0c14] p-8 transition-all duration-300 ease-out hover:border-blue-500/50 hover:bg-[#12121e] hover:shadow-[0_0_50px_rgba(37,99,235,0.2)] transform-gpu"
        // ESTILO DINÁMICO: Aplicamos la rotación calculada
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        }}
      >
        {/* --- Tu código original de aquí en adelante --- */}
        <div className="absolute -inset-px bg-gradient-to-br from-blue-600/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 group-hover:bg-blue-600/20 group-hover:border-blue-500/50">
          {icon}
        </div>
        
        <h3 className="relative z-10 mb-3 text-xl font-semibold text-white">
          {title}
        </h3>
        
        <p className="relative z-10 text-sm leading-relaxed text-white/50 group-hover:text-white/80">
          {text}
        </p>
      </article>
    </div>
  );
}