import { useState } from 'react';
import { useRevelarScroll } from '../hooks/useRevelarScroll';
import { useEfectoMagnetico } from '../hooks/useEfectoMagnetico';
import { useEfectoRipple } from '../hooks/useEfectoRipple';

export default function Ritual() {
  const [correo, setCorreo] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const { ref: refFormulario, estaRevelado } = useRevelarScroll({ umbral: 0.2 });
  const refEnviar = useEfectoMagnetico<HTMLButtonElement>();
  useEfectoRipple<HTMLButtonElement>(refEnviar);

  const validarCorreo = (valor: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!correo.trim()) {
      setError('El correo es requerido');
      return;
    }
    if (!validarCorreo(correo)) {
      setError('Ingresa un correo válido');
      return;
    }

    setEnviado(true);
    setCorreo('');
  };

  const idError = 'correo-error';

  return (
    <section id="ritual" className="py-40 relative flex flex-col items-center justify-center border-t border-neutral-900 bg-obsidian">
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-burgundy-light/20 to-transparent" />

      <div
        ref={refFormulario}
        className={`max-w-3xl w-full mx-auto px-6 text-center z-10 flex flex-col items-center transition-all duration-[1800ms] ease-sacro ${
          estaRevelado ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-[2px]'
        }`}
      >
        <span className="text-[10px] md:text-xs font-sans uppercase tracking-[0.4em] text-burgundy-light mb-6 block">
          Iniciación
        </span>
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-6 font-normal flex flex-wrap justify-center">
          <span className="overflow-hidden-mask">Únete</span>
          <span className="overflow-hidden-mask ml-[0.15em]">al</span>
          <span className="overflow-hidden-mask ml-[0.2em] italic normal-case text-white">Ritual</span>
        </h2>
        <p className="text-sm tracking-[0.05em] text-neutral-400 max-w-lg mx-auto mb-12 font-light leading-relaxed">
          Recibe en tu bandeja de entrada los secretos más recónditos de nuestras reservas, invitaciones a catas clandestinas y el privilegio de acceder a nuestros aquelarres.
        </p>

        {enviado ? (
          <div className="w-full max-w-md animate-reveal-up text-center">
            <div className="w-16 h-[1px] bg-gold-DEFAULT mx-auto mb-6" />
            <p className="text-gold-light font-serif italic text-lg">
              Tu llamado ha sido escuchado. Pronto recibirás noticias del aquelarre.
            </p>
            <button
              onClick={() => setEnviado(false)}
              className="mt-8 text-xs uppercase tracking-[0.3em] text-neutral-500 hover:text-gold-DEFAULT transition-colors duration-500 font-sans"
            >
              Enviar otro
            </button>
          </div>
        ) : (
          <form className="w-full max-w-md flex flex-col gap-6 items-center" onSubmit={manejarEnvio} noValidate>
            <div className="w-full relative group">
              <input
                id="ritual-correo"
                type="email"
                value={correo}
                onChange={(e) => { setCorreo(e.target.value); if (error) setError(''); }}
                placeholder="DIRECCIÓN DE CORREO"
                aria-label="Dirección de correo electrónico"
                aria-invalid={!!error}
                aria-describedby={error ? idError : undefined}
                className="w-full bg-transparent border-b pb-4 text-center text-sm tracking-[0.2em] text-neutral-200 placeholder-neutral-600 focus:outline-none transition-colors duration-500"
                style={{ borderColor: error ? '#3a0808' : '#404040' }}
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold-DEFAULT transition-all duration-700 group-focus-within:w-full group-hover:w-full" />
            </div>
            {error && (
              <p id={idError} role="alert" className="text-[10px] uppercase tracking-[0.3em] text-burgundy-light font-sans">
                {error}
              </p>
            )}
            <button
              ref={refEnviar}
              type="submit"
              className="relative overflow-hidden mt-4 border border-neutral-700 hover:border-gold-DEFAULT hover:text-gold-DEFAULT transition-all duration-700 ease-sacro px-12 py-4 uppercase text-xs tracking-[0.3em] font-sans bg-transparent w-full cursor-pointer"
            >
              Sellar el Pacto
            </button>
          </form>
        )}
      </div>

      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
