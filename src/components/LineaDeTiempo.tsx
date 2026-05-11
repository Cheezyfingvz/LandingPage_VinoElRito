import { useRevelarScroll } from '../hooks/useRevelarScroll';
import { pasosProceso } from '../data/proceso';

export default function LineaDeTiempo() {
  const { ref: refTitulo, estaRevelado: tituloRevelado } = useRevelarScroll({ umbral: 0.2 });
  const { ref: refLinea, estaRevelado: lineaRevelada } = useRevelarScroll({ umbral: 0.1 });
  const { ref: refPasos, revelado } = useRevelarScroll({ umbral: 0.15, observarHijos: true });

  return (
    <section id="proceso" className="py-32 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-burgundy-light/10 to-transparent pointer-events-none" />

      <div
        ref={refTitulo}
        className={`mb-24 text-center transition-all duration-[1800ms] ease-sacro ${
          tituloRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[4px]'
        }`}
      >
        <span className="text-[10px] md:text-xs font-sans uppercase tracking-[0.4em] text-burgundy-light mb-6 block">
          El Arte
        </span>
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-6 font-normal">
          El <span className="italic normal-case">Ritual</span> del Vino
        </h2>
        <div className="w-12 h-[1px] bg-gold-DEFAULT/50 mx-auto" />
      </div>

      <div ref={refPasos} className="relative max-w-3xl mx-auto">
        <div
          ref={refLinea}
          className="absolute left-6 md:left-1/2 md:-translate-x-[1px] top-0 w-[1px] bg-neutral-800 transition-all duration-[2000ms] ease-out"
          style={{ height: lineaRevelada ? '100%' : '0%' }}
        />

        {pasosProceso.map((paso, indice) => {
          const estaRevelado = revelado[indice] ?? false;
          const estaIzquierda = indice % 2 === 0;

          return (
            <div
              key={paso.id}
              className={`relative flex items-start mb-16 md:mb-24 last:mb-0 transition-all duration-[1800ms] ease-sacro ${
                estaRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[4px]'
              }`}
              style={{ transitionDelay: `${indice * 150}ms` }}
            >
              <div
                className={`flex-1 pl-4 md:pl-0 md:w-[calc(50%-24px)] md:flex-none ${
                  estaIzquierda ? 'md:mr-auto md:text-right md:pr-12' : 'md:ml-auto md:text-left md:pl-12'
                }`}
              >
                <div className={`max-w-xs ${estaIzquierda ? 'md:ml-auto' : ''}`}>
                  <span className="text-[11px] md:text-xs font-sans uppercase tracking-[0.4em] text-gold-DEFAULT/60">
                    {paso.anio}
                  </span>
                  <h3 className="text-sm md:text-lg font-display text-white uppercase tracking-[0.2em] mt-1 md:mt-2">
                    {paso.titulo}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed mt-2">
                    {paso.descripcion}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex-shrink-0 mx-6 md:mx-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border transition-colors duration-1000 ease-sacro flex items-center justify-center text-lg ${
                  estaRevelado
                    ? 'animate-node-bounce border-gold-DEFAULT bg-obsidian shadow-[0_0_20px_rgba(189,166,122,0.15)]'
                    : 'border-neutral-800 bg-obsidian'
                }`}>
                  <span className="text-base md:text-lg" style={{ filter: estaRevelado ? 'none' : 'grayscale(1) opacity(0.4)' }}>
                    {paso.icono}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
