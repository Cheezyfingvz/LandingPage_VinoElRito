import TarjetaVinedo from './TarjetaVinedo';
import { useRevelarScroll } from '../hooks/useRevelarScroll';
import { vinos } from '../data/vinos';

export default function GrillaVinedos() {
  const { ref: refGrilla, revelado } = useRevelarScroll({ umbral: 0.1, margenRaiz: '0px 0px -100px 0px', observarHijos: true });

  return (
    <section id="coleccion" className="py-32 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian">
      <div className="mb-24 text-center max-w-3xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-8 font-normal leading-tight">El Terroir</h2>
        <div className="w-12 h-[1px] bg-burgundy-light mb-8" />
        <p className="text-neutral-400 text-sm tracking-widest uppercase leading-loose">
          Criptas de sabor y reservas celestiales. Conoce a los custodios de nuestra tierra.
        </p>
      </div>

      <div ref={refGrilla} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {vinos.map((vinedo, indice) => {
          const estaRevelado = revelado[indice] ?? false;
          return (
            <div
              key={vinedo.id}
              className={`h-full transition-all duration-[1800ms] ease-sacro ${
                estaRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[4px]'
              }`}
              style={{ transitionDelay: `${indice * 150}ms` }}
            >
              <TarjetaVinedo vinedo={vinedo} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
