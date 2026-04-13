import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Ritual() {
  const formRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="ritual" className="py-40 relative flex flex-col items-center justify-center border-t border-neutral-900 bg-obsidian">
      {/* Background accents */}
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-burgundy-light/20 to-transparent"></div>
      
      <div ref={formRef} className="max-w-3xl w-full mx-auto px-6 text-center z-10 flex flex-col items-center">
        <span className="text-[10px] md:text-xs font-sans uppercase tracking-[0.4em] text-burgundy-light mb-6 block">
          Iniciación
        </span>
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-6 font-normal">
          Únete al <span className="text-white italic normal-case">Ritual</span>
        </h2>
        <p className="text-sm tracking-[0.05em] text-neutral-400 max-w-lg mx-auto mb-12 font-light leading-relaxed">
          Recibe en tu bandeja de entrada los secretos más recónditos de nuestras reservas, invitaciones a catas clandestinas y el privilegio de acceder a nuestros aquelarres.
        </p>

        <form className="w-full max-w-md flex flex-col gap-6 items-center" onSubmit={(e) => e.preventDefault()}>
          <div className="w-full relative group">
            <input 
              type="email" 
              placeholder="DIRECCIÓN DE CORREO" 
              className="w-full bg-transparent border-b border-neutral-700 pb-4 text-center text-sm tracking-[0.2em] text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-gold-DEFAULT transition-colors duration-500"
              required
            />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold-DEFAULT transition-all duration-700 group-hover:w-full"></div>
          </div>
          
          <button 
            type="submit" 
            className="mt-8 border border-neutral-700 hover:border-gold-DEFAULT hover:text-gold-DEFAULT transition-all duration-700 ease-sacro px-12 py-4 uppercase text-[10px] tracking-[0.3em] font-sans bg-transparent w-full"
          >
            Sellar el Pacto
          </button>
        </form>
      </div>

      {/* Atmospheric bottom gradient */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
