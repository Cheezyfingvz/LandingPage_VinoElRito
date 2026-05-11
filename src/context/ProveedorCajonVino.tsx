import { useState, useCallback, type ReactNode } from 'react';
import { ContextoCajonVino } from './cajonVino';
import type { Vinedo } from '../data/vinos';

export function ProveedorCajonVino({ children }: { children: ReactNode }) {
  const [estaAbierto, setEstaAbierto] = useState(false);
  const [vinoSeleccionado, setVinoSeleccionado] = useState<Vinedo | null>(null);

  const abrirCajon = useCallback((vino: Vinedo) => {
    setVinoSeleccionado(vino);
    setEstaAbierto(true);
  }, []);

  const cerrarCajon = useCallback(() => {
    setEstaAbierto(false);
  }, []);

  return (
    <ContextoCajonVino.Provider value={{ estaAbierto, vinoSeleccionado, abrirCajon, cerrarCajon }}>
      {children}
    </ContextoCajonVino.Provider>
  );
}
