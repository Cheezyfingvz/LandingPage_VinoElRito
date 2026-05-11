import { useState, useEffect, useCallback, useRef } from 'react';
import { enlacesNav } from '../data/navegacion';

function manejarClickNav(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const href = e.currentTarget.getAttribute('href');
  if (!href) return;
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function BarraNav() {
  const [desplazado, setDesplazado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const refCajon = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const manejarScroll = () => {
      setDesplazado(window.scrollY > 50);
    };
    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  useEffect(() => {
    if (!menuAbierto) return;

    const cajon = refCajon.current;
    if (!cajon) return;

    const elementosEnfocables = cajon.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const primero = elementosEnfocables[0];
    const ultimo = elementosEnfocables[elementosEnfocables.length - 1];

    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuAbierto(false);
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
  }, [menuAbierto]);

  const cerrarMenu = useCallback(() => setMenuAbierto(false), []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-sacro ${
        desplazado ? 'backdrop-blur-md bg-obsidian/80 border-b border-burgundy-light/70 py-4' : 'bg-transparent border-b border-burgundy-light/0 py-6'
      }`}
    >
      <div className="w-full px-8 md:px-16 lg:px-24 xl:px-[10%] h-12 flex items-center justify-between">
        <a href="#hero" onClick={manejarClickNav} className="text-xl font-serif text-gold-DEFAULT tracking-[0.2em] uppercase font-bold relative group overflow-hidden-mask">
          El Rito
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-DEFAULT transform scale-x-0 origin-left transition-transform duration-700 ease-sacro group-hover:scale-x-100" />
        </a>

        <ul className="hidden md:flex space-x-12">
          {enlacesNav.map((item) => (
            <li key={item.nombre}>
              <a
                href={item.href}
                onClick={manejarClickNav}
                className="relative text-xs uppercase tracking-widest text-neutral-400 hover:text-gold-DEFAULT transition-colors duration-500 group pb-1"
              >
                {item.nombre}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-burgundy-light scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          className="md:hidden p-3 text-gold-DEFAULT cursor-pointer relative z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-sacro">
            {menuAbierto ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        ref={refCajon}
        className={`fixed inset-0 z-40 transition-all duration-700 ease-sacro ${
          menuAbierto ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div
          onClick={cerrarMenu}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-700 ${
            menuAbierto ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 max-w-[80vw] bg-obsidian border-l border-neutral-900 transform transition-transform duration-700 ease-sacro ${
            menuAbierto ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <ul className="flex flex-col items-center justify-center h-full space-y-10">
            {enlacesNav.map((item, i) => (
              <li
                key={item.nombre}
                className={`transition-all duration-700 ease-sacro ${
                  menuAbierto
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: menuAbierto ? `${i * 100}ms` : '0ms' }}
              >
                <a
                  href={item.href}
                  onClick={(e) => { manejarClickNav(e); cerrarMenu(); }}
                  className="relative text-lg uppercase tracking-[0.3em] text-neutral-300 hover:text-gold-DEFAULT transition-colors duration-500 font-display group pb-1"
                >
                  {item.nombre}
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-burgundy-light scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
