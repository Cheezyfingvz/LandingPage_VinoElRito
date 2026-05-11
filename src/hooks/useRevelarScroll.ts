import { useEffect, useRef, useState, type RefObject } from 'react';

interface OpcionesRevelarScroll {
  umbral?: number;
  margenRaiz?: string;
  observarHijos?: boolean;
}

export function useRevelarScroll(opciones: OpcionesRevelarScroll & { observarHijos: true }): { ref: RefObject<HTMLDivElement | null>; revelado: boolean[] };
export function useRevelarScroll(opciones?: OpcionesRevelarScroll): { ref: RefObject<HTMLDivElement | null>; estaRevelado: boolean };
export function useRevelarScroll({ umbral = 0.1, margenRaiz = '0px', observarHijos = false }: OpcionesRevelarScroll = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [estaRevelado, setEstaRevelado] = useState(false);
  const [revelado, setRevelado] = useState<boolean[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (observarHijos) {
      const hijos = Array.from(el.children) as HTMLElement[];
      setRevelado(new Array(hijos.length).fill(false));

      const observador = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) {
            if (entrada.isIntersecting) {
              const indice = Number(entrada.target.getAttribute('data-indice'));
              setRevelado((anterior) => {
                if (anterior[indice]) return anterior;
                const siguiente = [...anterior];
                siguiente[indice] = true;
                return siguiente;
              });
              observador.unobserve(entrada.target);
            }
          }
        },
        { threshold: umbral, rootMargin: margenRaiz }
      );

      hijos.forEach((hijo, i) => {
        hijo.setAttribute('data-indice', String(i));
        observador.observe(hijo);
      });

      return () => observador.disconnect();
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) {
          setEstaRevelado(true);
          observador.unobserve(el);
        }
      },
      { threshold: umbral, rootMargin: margenRaiz }
    );

    observador.observe(el);
    return () => observador.disconnect();
  }, [umbral, margenRaiz, observarHijos]);

  if (observarHijos) {
    return { ref, revelado } as { ref: RefObject<HTMLDivElement | null>; revelado: boolean[] };
  }
  return { ref, estaRevelado } as { ref: RefObject<HTMLDivElement | null>; estaRevelado: boolean };
}
