import { useState } from 'react';
import { useEfectoInclinacion } from '../hooks/useEfectoInclinacion';
import { useCajonVino } from '../context/cajonVino';
import type { Vinedo } from '../data/vinos';

interface Props {
  vinedo: Vinedo;
}

export default function TarjetaVinedo({ vinedo }: Props) {
  const refInclinacion = useEfectoInclinacion<HTMLDivElement>({ maxInclinacion: 6, escala: 1.01 });
  const { abrirCajon } = useCajonVino();
  const [estaEnfocado, setEstaEnfocado] = useState(false);

  return (
    <div
      ref={refInclinacion}
      className={`group relative border bg-[#050505] p-10 md:p-14 overflow-hidden cursor-pointer w-full h-[300px] md:h-[500px] flex flex-col justify-end transition-all duration-700 ${
        estaEnfocado ? 'animate-border-glow-pulse' : 'border-[#1a1a1a]'
      }`}
      onClick={() => abrirCajon(vinedo)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') abrirCajon(vinedo); }}
      onMouseEnter={() => setEstaEnfocado(true)}
      onMouseLeave={() => setEstaEnfocado(false)}
      aria-label={`Ver detalles de ${vinedo.nombre}`}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={vinedo.imagen}
          alt={vinedo.nombre}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-[2000ms] ease-out transform group-hover:scale-110 opacity-30 group-hover:opacity-60 saturate-0 group-hover:saturate-50"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-10 transition-opacity duration-1000 group-hover:opacity-80" />
        <div className="absolute inset-0 bg-obsidian/40 z-10 mix-blend-overlay" />
      </div>

      <div className="relative z-20 flex flex-col items-start translate-y-8 group-hover:translate-y-0 transition-transform duration-[1200ms] ease-sacro">
        <span className="text-[11px] uppercase tracking-[0.4em] font-sans text-neutral-400 mb-5 inline-block group-hover:text-gold-light transition-colors duration-[1200ms]">
          {vinedo.region}
        </span>

        <h3 className="text-2xl md:text-3xl font-display text-white mb-6 tracking-[0.25em] font-light uppercase group-hover:scale-[1.02] transform origin-left transition-transform duration-1000 ease-out">
          {vinedo.nombre}
        </h3>

        <p className="text-xs font-sans text-neutral-300 font-light leading-relaxed mb-8 opacity-0 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-[1200ms] delay-150">
          {vinedo.descripcion}
        </p>

        <div className="w-full h-[1px] bg-[#222222] group-hover:bg-gold-DEFAULT/50 transition-colors duration-[1200ms] relative">
           <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[11px] tracking-[0.3em] uppercase font-sans text-gold-DEFAULT opacity-0 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-[1200ms] translate-x-8 group-hover:translate-x-0 pr-4 bg-transparent pl-4">
             Adentrarse
           </div>
        </div>
      </div>
    </div>
  );
}
