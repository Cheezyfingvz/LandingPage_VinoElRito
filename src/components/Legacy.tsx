import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Legacy() {
  const containerRef = useScrollReveal({ threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

  return (
    <section id="legado" className="py-32 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian relative">
      <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image/Visual Section */}
        <div className="relative h-[600px] w-full overflow-hidden group border border-[#1a1a1a]">
          {/* Image Layer */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-80"
            style={{ backgroundImage: "url('https://i.pinimg.com/originals/bc/c8/54/bcc854b36353728426eab383f9a16462.gif')" }}
          ></div>
          
          {/* Dark Overlay to ensure it blends seamlessly and text is readable */}
          <div className="absolute inset-0 bg-[#050505]/40 group-hover:bg-transparent transition-colors duration-1000 z-0"></div>

          {/* Text Layer */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 mix-blend-difference opacity-100 transition-opacity duration-[1200ms] group-hover:opacity-0">
             <p className="text-neutral-200 font-serif italic tracking-widest text-sm flex flex-col items-center gap-4 opacity-50">
                <span className="w-[1px] h-12 bg-neutral-400"></span>
                Archivos del Tiempo
                <span className="w-[1px] h-12 bg-neutral-400"></span>
             </p>
          </div>
          
          {/* Decorative Corner Borders */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold-DEFAULT/50 z-20 transition-colors duration-500 group-hover:border-gold-DEFAULT"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold-DEFAULT/50 z-20 transition-colors duration-500 group-hover:border-gold-DEFAULT"></div>
        </div>

        {/* Text/Content Section */}
        <div className="flex flex-col justify-center space-y-10 reveal-hidden" style={{ transitionDelay: '300ms' }}>
          <div>
            <span className="text-xs font-sans uppercase tracking-[0.4em] text-neutral-500 mb-6 block">
              Nuestro Origen
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white uppercase tracking-[0.25em] mb-8 font-normal leading-snug">
              El Pacto con <br/>
              <span className="text-white italic normal-case">La Tierra</span>
            </h2>
            <div className="w-16 h-[1px] bg-burgundy-light mb-8"></div>
          </div>
          
          <div className="space-y-6 text-sm md:text-base font-sans font-light tracking-[0.05em] text-neutral-400 leading-relaxed">
            <p>
              Herederos de un conocimiento ancestral, forjamos nuestro legado en las sombras de la cordillera. Cada vendimia es un sacrificio de sudor y tiempo, una ceremonia que transforma el fruto en elixir eterno.
            </p>
            <p>
              No hacemos vino; embotellamos misterios. Guardamos en nuestras barricas el silencio de las raíces más profundas y el fuego de un sol impaciente. Un arte oculto revelado sólo a aquellos que saben paladear la oscuridad.
            </p>
          </div>

          <div className="pt-8">
             <button className="text-xs uppercase tracking-[0.25em] font-sans pb-2 border-b border-gold-DEFAULT/50 hover:border-gold-DEFAULT text-gold-DEFAULT transition-all duration-500 hover:tracking-[0.3em]">
               Descubrir la Historia
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}
