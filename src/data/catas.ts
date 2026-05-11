export interface Cata {
  id: number;
  fecha: string;
  hora: string;
  titulo: string;
  vinos: string[];
  descripcion: string;
  capacidad: number;
}

export const catas: Cata[] = [
  {
    id: 1,
    fecha: '2026-06-21',
    hora: '20:00',
    titulo: 'Solsticio de Oscuridad',
    vinos: ['Black Blend', 'Reserva Especial 2019'],
    descripcion: 'En la noche más corta del año, abrimos nuestras puertas para una cata clandestina bajo las estrellas. Maridaje de sombras y sabores ancestrales.',
    capacidad: 24,
  },
  {
    id: 2,
    fecha: '2026-08-15',
    hora: '19:30',
    titulo: 'El Aquelarre de la Cosecha',
    vinos: ['Occultist\'s Choice', 'Reserva Privada'],
    descripcion: 'Celebración del inicio de la vendimia. Una noche de ritual, vino y misterio en las profundidades de nuestra cava. Acceso exclusivo a la añada más joven.',
    capacidad: 16,
  },
  {
    id: 3,
    fecha: '2026-10-31',
    hora: '21:00',
    titulo: 'La Noche de los Vinos Eternos',
    vinos: ['Toda la Colección', 'Edición Limitada 2015'],
    descripcion: 'En la víspera de Todos los Santos, desenterramos las añadas más antiguas de nuestra colección. Una velada donde los velos entre mundos se disipan.',
    capacidad: 20,
  },
];
