import VineyardCard, { type Vineyard } from './VineyardCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

const vineyardsData: Vineyard[] = [
  {
    id: 1,
    name: 'Cabernet Sauvignon',
    region: 'El elixir del alquimista',
    description: 'Donde la ciencia oculta se encuentra con la fuerza de la tierra. Bajo el sello de El Elixir del Alquimista, este Cabernet Sauvignon se manifiesta como el componente supremo de nuestra colección. Un cuerpo denso y arquitectónico que custodia el fuego de las especias y la profundidad del cassis, atrapados en un abrazo eterno de madera sombría. La pieza maestra que rige el orden de nuestras cavas, creada para los devotos de la perfección absoluta.',
    link: '#almaviva',
    image: 'https://i.pinimg.com/736x/52/0c/82/520c821ceafb6b2d8667ff20dbb7d13f.jpg', // Dark cellar/barrels
  },
  {
    id: 2,
    name: 'Merlot',
    region: 'El susurro del bosque',
    description: 'Un lamento de terciopelo que emerge de las profundidades donde la vegetación devora la luz. El Susurro del Bosque es la esencia de este Merlot: una oscuridad que no golpea, sino que envuelve como la niebla en un cementerio de robles. Frutos negros en descomposición poética y el rastro de la tierra húmeda se funden en una seda espesa. Es el elixir de los rincones olvidados, destinado a quienes saben que el silencio es el grito más potente.',
    link: '#concha-y-toro',
    image: 'https://images.unsplash.com/photo-1589695900288-dde3e1b4c9b9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8', // Red wine glass dark
  },
  {
    id: 3,
    name: 'Carménère',
    region: 'El Renegado del Olvido',
    description: 'Es la cepa que burló a la muerte, el espíritu que regresó del abismo cuando el mundo ya lo creía ceniza. Es el vínculo perdido, un elixir de naturaleza salvaje y mística que respira con el pulso de la selva y la tierra mojada.',
    link: '#montes',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2600&auto=format&fit=crop', // Vineyards dark moody
  },
  {
    id: 4,
    name: 'Syrah',
    region: 'El Dominio Absoluto',
    description: 'Sangre de la tierra en su estado más puro y letal. Este Syrah es el testamento de excelencia de la bodega: un velo de sombra que inunda el sentido. Carácter de hierro, alma de frutos negros y el estigma de la pimienta. El vino que domina sobre todos los demás, creado para los devotos de la intensidad absoluta.',
    link: '#syrah',
    image: 'https://i.pinimg.com/1200x/dc/4f/40/dc4f409d15b43bf6a85a04d56fbf9573.jpg', // Modern architecture / moody
  },
  {
    id: 5,
    name: 'Malbec',
    region: 'El Ocultista',
    description: 'Sangre de la tierra transmutada por artes que el sol no comprende. Bajo la mirada de El Ocultista, este Malbec se despliega como un rito de revelación; una densidad aterciopelada que inunda el espíritu antes que el paladar. Notas de frutos negros emerge de la penumbra, guiadas por una estructura que solo el silencio y la oscuridad saben forjar. El veredicto final para los devotos de lo invisible.',
    link: '#sena',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2940&auto=format&fit=crop', // Perfect grapes / occult
  }
];

export default function VineyardGrid() {
  const gridRef = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

  return (
    <section id="coleccion" className="py-32 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto bg-obsidian">
      <div className="mb-24 text-center max-w-3xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-display text-white uppercase tracking-[0.25em] mb-8 font-normal leading-tight">El Terroir</h2>
        <div className="w-12 h-[1px] bg-burgundy-light mb-8"></div>
        <p className="text-neutral-400 text-sm tracking-widest uppercase leading-loose">
          Criptas de sabor y reservas celestiales. Conoce a los custodios de nuestra tierra.
        </p>
      </div>

      {/* Grid Layout - we use flex wrap since it's an uneven number or grid columns */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {vineyardsData.map((vineyard, index) => {
          // Add inline style transition delay based on index for staggered effect inside the observer hook logic
          return (
             <div key={vineyard.id} style={{ transitionDelay: `${index * 150}ms` }} className="h-full">
                <VineyardCard vineyard={vineyard} />
             </div>
          );
        })}
      </div>
    </section>
  );
}
