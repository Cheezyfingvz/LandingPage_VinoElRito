import { useEffect, useState } from 'react';
import { useRevelarScroll } from '../hooks/useRevelarScroll';
import { estadisticas } from '../data/estadisticas';

function NumeroAnimado({ objetivo, estaRevelado }: { objetivo: number; estaRevelado: boolean }) {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    if (!estaRevelado) return;

    const duracion = 2000;
    let tiempoInicio: number | null = null;
    let idAnimacion: number;

    const animar = (time: number) => {
      if (!tiempoInicio) tiempoInicio = time;
      const transcurrido = time - tiempoInicio;
      const progreso = Math.min(transcurrido / duracion, 1);
      const suavizado = 1 - Math.pow(1 - progreso, 3);
      setActual(Math.floor(suavizado * objetivo));
      if (progreso < 1) idAnimacion = requestAnimationFrame(animar);
    };

    idAnimacion = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(idAnimacion);
  }, [estaRevelado, objetivo]);

  return <span>{actual.toLocaleString()}</span>;
}

export default function BarraEstadisticas() {
  const { ref: refContenedor, estaRevelado } = useRevelarScroll({ umbral: 0.3 });

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian">
      <div
        ref={refContenedor}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
      >
        {estadisticas.map((estadistica, i) => (
          <div
            key={estadistica.id}
            className={`text-center transition-all duration-[1200ms] ease-sacro ${
              estaRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-[2px]'
            }`}
            style={{ transitionDelay: `${i * 200}ms` }}
          >
            <span className="block text-3xl md:text-5xl font-display text-gold-DEFAULT tracking-[0.1em] mb-3">
              {estaRevelado ? <NumeroAnimado objetivo={estadistica.valor} estaRevelado={estaRevelado} /> : '0'}
              {estadistica.sufijo}
            </span>
            <span className="block text-[11px] md:text-xs font-sans uppercase tracking-[0.3em] text-neutral-500">
              {estadistica.etiqueta}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
