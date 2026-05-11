import { useEffect, useRef } from 'react';
import { useCajonVino } from '../context/cajonVino';
import { useEfectoMagnetico } from '../hooks/useEfectoMagnetico';
import { useEfectoRipple } from '../hooks/useEfectoRipple';

export default function CajonVino() {
  const { estaAbierto, vinoSeleccionado, cerrarCajon } = useCajonVino();
  const refCajon = useRef<HTMLDivElement>(null);
  const refReserva = useEfectoMagnetico<HTMLButtonElement>();
  useEfectoRipple<HTMLButtonElement>(refReserva);

  useEffect(() => {
    if (!estaAbierto || !refCajon.current) return;

    const elementosEnfocables = refCajon.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const primero = elementosEnfocables[0];
    const ultimo = elementosEnfocables[elementosEnfocables.length - 1];

    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cerrarCajon();
        return;
      }

      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === primero) {
            e.preventDefault();
            ultimo?.focus();
          }
        } else {
          if (document.activeElement === ultimo) {
            e.preventDefault();
            primero?.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', manejarTecla);
    primero?.focus();

    return () => document.removeEventListener('keydown', manejarTecla);
  }, [estaAbierto, cerrarCajon]);

  if (!vinoSeleccionado) return null;

  return (
    <>
      <div
        className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-700 ease-sacro ${
          estaAbierto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={cerrarCajon}
        aria-hidden="true"
      />

      <div
        ref={refCajon}
        role="dialog"
        aria-modal="true"
        aria-label={`Detalles de ${vinoSeleccionado.nombre}`}
        className={`fixed top-0 right-0 z-[101] h-full w-full max-w-lg bg-obsidian border-l border-neutral-900 transition-transform duration-700 ease-sacro overflow-y-auto ${
          estaAbierto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="relative min-h-full flex flex-col">
          <div className={`relative h-72 overflow-hidden ${estaAbierto ? 'clip-reveal is-revealed' : 'clip-reveal'}`}>
            <img
              src={vinoSeleccionado.imagen}
              alt={vinoSeleccionado.nombre}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />

            <button
              onClick={cerrarCajon}
              aria-label="Cerrar panel"
              className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center border border-neutral-600 hover:border-gold-DEFAULT hover:text-gold-DEFAULT transition-colors duration-500 text-neutral-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 px-8 md:px-12 py-10">
            <span className="text-xs font-sans uppercase tracking-[0.4em] text-gold-DEFAULT/60 mb-4 block">
              {vinoSeleccionado.region}
            </span>

            <h2 className="text-2xl md:text-3xl font-display text-white uppercase tracking-[0.25em] mb-6 font-light">
              {vinoSeleccionado.nombre}
            </h2>

            <div className="w-12 h-[1px] bg-gold-DEFAULT/50 mb-8" />

            <p className="text-sm text-neutral-300 font-light leading-relaxed mb-10">
              {vinoSeleccionado.descripcion}
            </p>

            <div className="space-y-6 mb-10">
              <div>
                <span className="text-xs font-sans uppercase tracking-[0.3em] text-neutral-500 block mb-2">
                  Notas de Cata
                </span>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Un cuerpo denso y arquitectónico que custodia el fuego de las especias y la profundidad del cassis. Taninos firmes que prometen una evolución eterna en botella.
                </p>
              </div>

              <div>
                <span className="text-xs font-sans uppercase tracking-[0.3em] text-neutral-500 block mb-2">
                  Maridaje
                </span>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  Carnes rojas añejadas, cordero al romero, setas silvestres salteadas, chocolates oscuros con especias.
                </p>
              </div>

              <div>
                <span className="text-xs font-sans uppercase tracking-[0.3em] text-neutral-500 block mb-2">
                  Temperatura de Servicio
                </span>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  16-18°C
                </p>
              </div>
            </div>

            <button
              ref={refReserva}
              className="relative overflow-hidden w-full border border-gold-DEFAULT/50 hover:border-gold-DEFAULT hover:bg-gold-DEFAULT/10 transition-all duration-700 ease-sacro px-8 py-4 uppercase text-xs tracking-[0.3em] font-sans bg-transparent text-gold-DEFAULT cursor-pointer"
            >
              Reservar esta Añada
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
