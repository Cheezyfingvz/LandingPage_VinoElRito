import { useState, useEffect, useRef } from 'react';

export default function ProgresoScroll() {
  const [progreso, setProgreso] = useState(0);
  const refBarra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const manejarScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgreso(total > 0 ? Math.min(window.scrollY / total, 1) : 0);
    };
    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[9998] h-[2px] bg-transparent pointer-events-none">
      <div
        ref={refBarra}
        className="h-full bg-gradient-to-r from-burgundy-light via-gold-DEFAULT to-burgundy-light origin-left"
        style={{ transform: `scaleX(${progreso})` }}
      />
    </div>
  );
}
