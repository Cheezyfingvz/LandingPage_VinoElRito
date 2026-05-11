import { useRevelarScroll } from '../hooks/useRevelarScroll';
import { useEfectoMagnetico } from '../hooks/useEfectoMagnetico';
import { useEfectoRipple } from '../hooks/useEfectoRipple';
import { catas } from '../data/catas';

const nombresMeses = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

function formatearFecha(fechaStr: string) {
  const f = new Date(fechaStr + 'T00:00:00');
  return {
    dia: f.getDate(),
    mes: nombresMeses[f.getMonth()] ?? '',
    anio: f.getFullYear(),
  };
}

function TarjetaCata({ cata }: { cata: typeof catas[0] }) {
  const refBoton = useEfectoMagnetico<HTMLButtonElement>();
  useEfectoRipple<HTMLButtonElement>(refBoton);
  const { dia, mes } = formatearFecha(cata.fecha);

  return (
    <article
      className="group border border-[#1a1a1a] bg-[#050505] p-8 md:p-10 flex flex-col transition-all duration-700 hover:border-gold-DEFAULT/30 hover:animate-border-glow-pulse"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="text-center">
          <span className="text-[9px] font-sans uppercase tracking-[0.4em] text-gold-DEFAULT/60 block">
            {mes}
          </span>
          <span className="text-3xl font-display text-white block leading-none mt-1">
            {dia}
          </span>
          <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-neutral-500 block mt-1">
            {cata.hora}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[9px] font-sans uppercase tracking-[0.3em] text-neutral-500 block">
            Plazas
          </span>
          <span className="text-lg font-display text-gold-DEFAULT block">
            {cata.capacidad}
          </span>
        </div>
      </div>

      <h3 className="text-lg font-display text-white uppercase tracking-[0.2em] mb-4 group-hover:text-gold-DEFAULT transition-colors duration-700">
        {cata.titulo}
      </h3>

      <p className="text-xs text-neutral-400 font-light leading-relaxed mb-6 flex-1">
        {cata.descripcion}
      </p>

      <div className="border-t border-neutral-900 pt-4 mb-6">
        <span className="text-[9px] font-sans uppercase tracking-[0.3em] text-neutral-500 block mb-2">
          Vinos
        </span>
        <div className="flex flex-wrap gap-2">
          {cata.vinos.map((vino) => (
            <span
              key={vino}
              className="text-[11px] font-sans uppercase tracking-[0.2em] border border-neutral-800 px-3 py-1 text-neutral-400"
            >
              {vino}
            </span>
          ))}
        </div>
      </div>

      <button
        ref={refBoton}
        className="relative overflow-hidden w-full border border-neutral-700 hover:border-gold-DEFAULT hover:text-gold-DEFAULT transition-all duration-700 ease-sacro px-6 py-4 uppercase text-xs tracking-[0.3em] font-sans bg-transparent cursor-pointer"
      >
        Confirmar Asistencia
      </button>
    </article>
  );
}

export default function Catas() {
  const { ref: refTitulo, estaRevelado: tituloRevelado } = useRevelarScroll({ umbral: 0.2 });
  const { ref: refGrilla, revelado } = useRevelarScroll({ umbral: 0.1, observarHijos: true });

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian relative">
      <div
        ref={refTitulo}
        className={`mb-20 text-center transition-all duration-[1800ms] ease-sacro ${
          tituloRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[4px]'
        }`}
      >
        <span className="text-[10px] md:text-xs font-sans uppercase tracking-[0.4em] text-burgundy-light mb-6 block">
          Aquelarres
        </span>
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-6 font-normal">
          Próximos <span className="italic normal-case">Rituales</span>
        </h2>
        <p className="text-sm tracking-[0.05em] text-neutral-400 max-w-lg mx-auto font-light">
          Eventos exclusivos para los iniciados en el culto de El Rito.
        </p>
      </div>

      <div ref={refGrilla} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {catas.map((cata, indice) => {
          const estaRevelado = revelado[indice] ?? false;
          return (
            <div
              key={cata.id}
              className={`transition-all duration-[1800ms] ease-sacro ${
                estaRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[4px]'
              }`}
              style={{ transitionDelay: `${indice * 150}ms` }}
            >
              <TarjetaCata cata={cata} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
