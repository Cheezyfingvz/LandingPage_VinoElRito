export interface Estadistica {
  id: number;
  valor: number;
  sufijo: string;
  etiqueta: string;
}

export const estadisticas: Estadistica[] = [
  { id: 1, valor: 12, sufijo: '', etiqueta: 'Años de Legado' },
  { id: 2, valor: 5000, sufijo: '+', etiqueta: 'Barricas Activas' },
  { id: 3, valor: 47, sufijo: '', etiqueta: 'Hectáreas' },
  { id: 4, valor: 128, sufijo: '', etiqueta: 'Premios Internacionales' },
];
