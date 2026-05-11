import { useEffect, useRef } from 'react';

interface OpcionesInclinacion {
  maxInclinacion?: number;
  perspectiva?: number;
  escala?: number;
  velocidad?: number;
}

export function useEfectoInclinacion<T extends HTMLElement>({
  maxInclinacion = 8,
  perspectiva = 1000,
  escala = 1.02,
  velocidad = 400,
}: OpcionesInclinacion = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let estaFlotando = false;

    const manejarMovimientoRaton = (e: MouseEvent) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centroX = rect.width / 2;
      const centroY = rect.height / 2;
      const rotarX = ((y - centroY) / centroY) * -maxInclinacion;
      const rotarY = ((x - centroX) / centroX) * maxInclinacion;

      el.style.transform = `perspective(${perspectiva}px) rotateX(${rotarX}deg) rotateY(${rotarY}deg) scale3d(${escala}, ${escala}, ${escala})`;
    };

    const manejarEntradaRaton = () => {
      estaFlotando = true;
    };

    const manejarSalidaRaton = () => {
      estaFlotando = false;
      if (!el) return;
      el.style.transform = `perspective(${perspectiva}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      el.style.transition = `transform ${velocidad}ms ease`;
      setTimeout(() => {
        if (el && !estaFlotando) el.style.transition = '';
      }, velocidad);
    };

    el.addEventListener('mousemove', manejarMovimientoRaton);
    el.addEventListener('mouseenter', manejarEntradaRaton);
    el.addEventListener('mouseleave', manejarSalidaRaton);

    return () => {
      el.removeEventListener('mousemove', manejarMovimientoRaton);
      el.removeEventListener('mouseenter', manejarEntradaRaton);
      el.removeEventListener('mouseleave', manejarSalidaRaton);
    };
  }, [maxInclinacion, perspectiva, escala, velocidad]);

  return ref;
}
