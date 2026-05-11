import { createContext, useContext } from 'react';
import type { Vinedo } from '../data/vinos';

interface EstadoCajonVino {
  estaAbierto: boolean;
  vinoSeleccionado: Vinedo | null;
  abrirCajon: (vino: Vinedo) => void;
  cerrarCajon: () => void;
}

export const ContextoCajonVino = createContext<EstadoCajonVino | null>(null);

export function useCajonVino(): EstadoCajonVino {
  const ctx = useContext(ContextoCajonVino);
  if (!ctx) {
    throw new Error('useCajonVino debe usarse dentro de un ProveedorCajonVino');
  }
  return ctx;
}
