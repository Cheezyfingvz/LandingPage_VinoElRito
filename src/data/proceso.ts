export interface PasoProceso {
  id: number;
  anio: string;
  titulo: string;
  descripcion: string;
  icono: string;
}

export const pasosProceso: PasoProceso[] = [
  {
    id: 1,
    anio: 'Marca',
    titulo: 'Cosecha Nocturna',
    descripcion: 'Bajo el manto de la noche, cuando la luna gobierna los ciclos, nuestras manos seleccionan cada racimo. El frío preserva la esencia y la oscuridad guarda el secreto.',
    icono: '🌙',
  },
  {
    id: 2,
    anio: 'Selección',
    titulo: 'El Rito de la Criba',
    descripcion: 'Solo las uvas que han susurrado su verdad pasan el umbral. Cada grano es examinado como un manuscrito antiguo en busca del carácter y la profundidad que merecen nuestra bodega.',
    icono: '🔮',
  },
  {
    id: 3,
    anio: 'Fermentación',
    titulo: 'La Alquimia del Tiempo',
    descripcion: 'En tinajas de concreto y acero, la transformación ocurre en silencio. Levaduras salvajes dialogan con el mosto para crear un lenguaje de taninos y aromas que solo el tiempo descifrará.',
    icono: '⚗️',
  },
  {
    id: 4,
    anio: 'Crianza',
    titulo: 'El Susurro de la Barrica',
    descripcion: 'Roble francés y americano custodian el elixir en cámaras subterráneas. Meses de paciencia donde la madera presta su voz al vino, creando capas de complejidad y misterio.',
    icono: '🪘',
  },
  {
    id: 5,
    anio: 'Embotellado',
    titulo: 'El Pacto Final',
    descripcion: 'En la hora más oscura del alba, cada botella es sellada con cera negra y lacrada con el sello de El Rito. Un juramento líquido listo para ser revelado por quien se atreva a descifrarlo.',
    icono: '🏺',
  },
];
