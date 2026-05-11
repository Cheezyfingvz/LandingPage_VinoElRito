export interface Vinedo {
  id: number;
  nombre: string;
  region: string;
  descripcion: string;
  imagen: string;
}

export const vinos: Vinedo[] = [
  {
    id: 1,
    nombre: 'Cabernet Sauvignon',
    region: 'El elixir del alquimista',
    descripcion: 'Donde la ciencia oculta se encuentra con la fuerza de la tierra. Bajo el sello de El Elixir del Alquimista, este Cabernet Sauvignon se manifiesta como el componente supremo de nuestra colección. Un cuerpo denso y arquitectónico que custodia el fuego de las especias y la profundidad del cassis, atrapados en un abrazo eterno de madera sombría. La pieza maestra que rige el orden de nuestras cavas, creada para los devotos de la perfección absoluta.',
    imagen: 'https://i.pinimg.com/736x/52/0c/82/520c821ceafb6b2d8667ff20dbb7d13f.jpg',
  },
  {
    id: 2,
    nombre: 'Merlot',
    region: 'El susurro del bosque',
    descripcion: 'Un lamento de terciopelo que emerge de las profundidades donde la vegetación devora la luz. El Susurro del Bosque es la esencia de este Merlot: una oscuridad que no golpea, sino que envuelve como la niebla en un cementerio de robles. Frutos negros en descomposición poética y el rastro de la tierra húmeda se funden en una seda espesa. Es el elixir de los rincones olvidados, destinado a quienes saben que el silencio es el grito más potente.',
    imagen: 'https://images.unsplash.com/photo-1589695900288-dde3e1b4c9b9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8',
  },
  {
    id: 3,
    nombre: 'Carménère',
    region: 'El Renegado del Olvido',
    descripcion: 'Es la cepa que burló a la muerte, el espíritu que regresó del abismo cuando el mundo ya lo creía ceniza. Es el vínculo perdido, un elixir de naturaleza salvaje y mística que respira con el pulso de la selva y la tierra mojada.',
    imagen: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2600&auto=format&fit=crop',
  },
  {
    id: 4,
    nombre: 'Syrah',
    region: 'El Dominio Absoluto',
    descripcion: 'Sangre de la tierra en su estado más puro y letal. Este Syrah es el testamento de excelencia de la bodega: un velo de sombra que inunda el sentido. Carácter de hierro, alma de frutos negros y el estigma de la pimienta. El vino que domina sobre todos los demás, creado para los devotos de la intensidad absoluta.',
    imagen: 'https://i.pinimg.com/1200x/dc/4f/40/dc4f409d15b43bf6a85a04d56fbf9573.jpg',
  },
  {
    id: 5,
    nombre: 'Malbec',
    region: 'El Ocultista',
    descripcion: 'Sangre de la tierra transmutada por artes que el sol no comprende. Bajo la mirada de El Ocultista, este Malbec se despliega como un rito de revelación; una densidad aterciopelada que inunda el espíritu antes que el paladar. Notas de frutos negros emerge de la penumbra, guiadas por una estructura que solo el silencio y la oscuridad saben forjar. El veredicto final para los devotos de lo invisible.',
    imagen: 'https://i.pinimg.com/736x/5b/d8/71/5bd87160eb2141d6edf99212dcc92cde.jpg',
  },
];
