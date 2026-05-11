import { useEffect, useRef } from 'react';

interface Particula {
  x: number;
  y: number;
  tamano: number;
  velocidadX: number;
  velocidadY: number;
  opacidad: number;
}

export default function ParticulasDoradas() {
  const refLienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefiereReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefiereReducido) return;

    const lienzo = refLienzo.current;
    if (!lienzo) return;

    const ctx = lienzo.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const redimensionar = () => {
      lienzo.width = window.innerWidth * dpr;
      lienzo.height = window.innerHeight * dpr;
      lienzo.style.width = `${window.innerWidth}px`;
      lienzo.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };
    redimensionar();
    window.addEventListener('resize', redimensionar);

    const particulas: Particula[] = Array.from({ length: 35 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      tamano: Math.random() * 2.5 + 0.5,
      velocidadX: (Math.random() - 0.5) * 0.2,
      velocidadY: (Math.random() - 0.5) * 0.2 - 0.08,
      opacidad: Math.random() * 0.25 + 0.03,
    }));

    let idAnimacion: number;

    const animar = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const p of particulas) {
        p.x += p.velocidadX;
        p.y += p.velocidadY;

        if (p.x < 0) p.x = window.innerWidth;
        if (p.x > window.innerWidth) p.x = 0;
        if (p.y < 0) p.y = window.innerHeight;
        if (p.y > window.innerHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.tamano, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(189, 166, 122, ${p.opacidad})`;
        ctx.fill();
      }

      idAnimacion = requestAnimationFrame(animar);
    };

    animar();

    return () => {
      cancelAnimationFrame(idAnimacion);
      window.removeEventListener('resize', redimensionar);
    };
  }, []);

  return (
    <canvas
      ref={refLienzo}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}
