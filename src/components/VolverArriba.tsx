import { useState, useEffect } from 'react';

export default function VolverArriba() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const manejarScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  const subirArriba = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={subirArriba}
      aria-label="Volver arriba"
      className={`fixed bottom-8 right-8 z-50 w-12 h-12 flex items-center justify-center border border-neutral-700 bg-obsidian/80 backdrop-blur-sm text-gold-DEFAULT/60 hover:text-gold-DEFAULT hover:border-gold-DEFAULT/50 transition-all duration-700 ease-sacro ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
