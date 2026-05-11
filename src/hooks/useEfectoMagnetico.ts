import { useEffect, useRef } from 'react';

interface OpcionesMagneticas {
  fuerza?: number;
  radio?: number;
  velocidad?: number;
}

export function useEfectoMagnetico<T extends HTMLElement>({
  fuerza = 0.3,
  radio = 200,
  velocidad = 400,
}: OpcionesMagneticas = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let estaFlotando = false;

    const manejarMovimientoRaton = (e: MouseEvent) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centroX = rect.left + rect.width / 2;
      const centroY = rect.top + rect.height / 2;
      const distX = e.clientX - centroX;
      const distY = e.clientY - centroY;
      const dist = Math.sqrt(distX * distX + distY * distY);

      if (dist > radio) {
        if (estaFlotando) {
          estaFlotando = false;
          el.style.transform = 'translate(0, 0)';
        }
        return;
      }

      estaFlotando = true;
      const intensidad = 1 - dist / radio;
      const tx = distX * fuerza * intensidad;
      const ty = distY * fuerza * intensidad;

      el.style.transform = `translate(${tx}px, ${ty}px)`;
    };

    const manejarSalidaRaton = () => {
      estaFlotando = false;
      if (!el) return;
      el.style.transform = 'translate(0, 0)';
      el.style.transition = `transform ${velocidad}ms ease`;
      setTimeout(() => {
        if (el && !estaFlotando) el.style.transition = '';
      }, velocidad);
    };

    el.addEventListener('mousemove', manejarMovimientoRaton);
    el.addEventListener('mouseleave', manejarSalidaRaton);

    return () => {
      el.removeEventListener('mousemove', manejarMovimientoRaton);
      el.removeEventListener('mouseleave', manejarSalidaRaton);
    };
  }, [fuerza, radio, velocidad]);

  return ref;
}
