import { useRevelarScroll } from '../hooks/useRevelarScroll';

export default function PieDeslizante() {
  const { ref: refSeccion, estaRevelado } = useRevelarScroll({ umbral: 0.1 });

  return (
    <section
      ref={refSeccion}
      className="overflow-hidden py-8 border-t border-neutral-900 bg-obsidian"
    >
      <div
        className={`animate-marquee flex gap-12 whitespace-nowrap ${
          estaRevelado ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transition: 'opacity 1.5s ease' }}
        aria-hidden="true"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-gold-DEFAULT/20 font-display"
          >
            EL RITO &middot; RESERVA &middot; BLACK BLEND &middot; OCCULTIST&apos;S CHOICE &middot; RESERVA ESPECIAL &middot; RESERVA PRIVADA &middot;
          </span>
        ))}
      </div>
    </section>
  );
}
