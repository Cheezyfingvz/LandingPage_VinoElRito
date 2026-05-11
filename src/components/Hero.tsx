import { useEffect, useRef } from 'react';
import { useEfectoMagnetico } from '../hooks/useEfectoMagnetico';
import { useEfectoRipple } from '../hooks/useEfectoRipple';
import ParticulasDoradas from './ParticulasDoradas';

export default function Hero() {
  const refFondo = useRef<HTMLDivElement>(null);
  const refCta = useEfectoMagnetico<HTMLButtonElement>();
  useEfectoRipple<HTMLButtonElement>(refCta);

  useEffect(() => {
    const prefiereReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefiereReducido) return;

    let actualizando = false;
    const manejarScroll = () => {
      if (!actualizando) {
        window.requestAnimationFrame(() => {
          if (refFondo.current) {
            refFondo.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
          }
          actualizando = false;
        });
        actualizando = true;
      }
    };

    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#050505]">
      <div ref={refFondo} className="absolute inset-0 z-0 flex items-center justify-start md:justify-center lg:justify-start lg:pl-[10%] will-change-transform">
        <div
          className="w-[150%] md:w-[700px] h-[700px] bg-center bg-no-repeat opacity-[0.95] animate-slow-zoom mix-blend-screen"
          style={{
            backgroundImage: "url('/bg-hero-pinterest.jpg')",
            backgroundSize: "contain",
            filter: "contrast(1.8) brightness(0.5) saturate(1.2)",
            maskImage: "radial-gradient(circle at center, black 35%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 60%)",
          }}
        />
      </div>

      <ParticulasDoradas />

      <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-[#050505]/30 to-[#050505]/90" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent opacity-90" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-16 flex justify-end">
        <div className="w-full md:w-[60%] lg:w-[45%] flex flex-col items-start text-left mt-24 mb-32 xl:my-0 pb-16">
          <div className="overflow-hidden-mask mb-6">
            <span className="inline-block text-xs md:text-sm font-display uppercase tracking-[0.5em] text-neutral-300 font-semibold animate-mask-up" style={{ animationDelay: '0.4s' }}>
              Iniciado
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-display text-white uppercase tracking-[0.35em] font-normal leading-tight flex flex-wrap">
              <span className="overflow-hidden-mask">
                <span className="block animate-mask-up" style={{ animationDelay: '0.6s' }}>Siente</span>
              </span>
              <span className="hidden sm:block basis-full" />
              <span className="overflow-hidden-mask sm:ml-[0.15em]">
                <span className="block animate-mask-up" style={{ animationDelay: '0.85s' }}>La</span>
              </span>
              <span className="overflow-hidden-mask sm:ml-[0.2em]">
                <span className="block animate-mask-up" style={{ animationDelay: '1.1s' }}>Leyenda</span>
              </span>
            </h1>
          </div>

          <p className="text-sm md:text-[14px] font-sans font-medium tracking-[0.02em] text-[#cccccc] leading-relaxed mb-10 max-w-[420px] animate-blur-fade" style={{ animationDelay: '1.3s' }}>
            Más que una copa de vino, es el susurro de una historia que nace en la oscuridad de nuestras bodegas.<br className="hidden md:block"/> Un legado custodiado por el tiempo, donde cada nota revela el secreto mejor guardado de la tierra.
          </p>

          <button
            ref={refCta}
            className="relative overflow-hidden border border-white hover:bg-white hover:text-black transition-colors duration-[1200ms] ease-sacro px-8 py-3 text-[13px] font-sans font-medium text-white bg-transparent animate-blur-fade cursor-pointer"
            style={{ animationDelay: '1.5s' }}
          >
            Descubre los vinos
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 w-full bg-gradient-to-t from-[#050505] to-transparent z-20 pb-8 pt-16 animate-reveal-up" style={{ animationDelay: '1.5s' }}>
         <div className="max-w-[1400px] mx-auto flex flex-wrap justify-center sm:justify-between items-center text-[9px] md:text-[10px] text-neutral-400 font-display uppercase tracking-[0.4em] font-bold px-6 lg:px-16 gap-x-6 gap-y-4">
            <span className="text-neutral-200 transition-all duration-500 text-white">RESERVA</span>
            <span className="text-neutral-400 transition-all duration-500">BLACK BLEND</span>
            <span className="text-neutral-400 transition-all duration-500">OCCULTIST'S CHOICE</span>
            <span className="text-neutral-400 transition-all duration-500">RESERVA ESPECIAL</span>
            <span className="text-neutral-400 transition-all duration-500">RESERVA PRIVADA</span>
         </div>
      </div>
    </section>
  );
}
