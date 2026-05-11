import { useEffect, useRef, type RefObject } from 'react';

export function useEfectoRipple<T extends HTMLElement>(refCompartida?: RefObject<T | null>) {
  const refInterna = useRef<T | null>(null);
  const refObjetivo = refCompartida ?? refInterna;

  useEffect(() => {
    const el = refObjetivo.current;
    if (!el) return;

    if (!refCompartida) {
      el.style.position = 'relative';
      el.style.overflow = 'hidden';
    }

    const manejarClick = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const tamano = Math.max(rect.width, rect.height) * 2;

      const onda = document.createElement('span');
      Object.assign(onda.style, {
        position: 'absolute',
        top: `${y}px`,
        left: `${x}px`,
        width: '0',
        height: '0',
        borderRadius: '50%',
        background: 'rgba(189, 166, 122, 0.25)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1), height 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease',
      });

      el.appendChild(onda);

      requestAnimationFrame(() => {
        onda.style.width = `${tamano}px`;
        onda.style.height = `${tamano}px`;
        onda.style.opacity = '0';
      });

      setTimeout(() => { if (onda.parentNode) onda.remove(); }, 700);
    };

    el.addEventListener('click', manejarClick);
    return () => el.removeEventListener('click', manejarClick);
  }, [refObjetivo, refCompartida]);

  return refObjetivo;
}
