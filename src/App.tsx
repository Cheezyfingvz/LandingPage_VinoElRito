import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VineyardGrid from './components/VineyardGrid';
import Legacy from './components/Legacy';
import Ritual from './components/Ritual';
import NoiseOverlay from './components/NoiseOverlay';

function App() {
  return (
    <div className="min-h-screen bg-obsidian text-neutral-200 font-sans selection:bg-burgundy-light selection:text-white">
      <NoiseOverlay />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Un espacio de transición o un bloque que introduzca el viñedo */}
        <section id="terroir" className="py-24 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xl md:text-2xl font-serif text-neutral-300 leading-relaxed italic opacity-80">
            "En la confluencia de la cordillera y el mar bravío, encontramos la oscuridad necesaria para crear la luz. Este es nuestro sacramento."
          </p>
          <div className="mt-8 w-[1px] h-24 bg-neutral-800 mx-auto"></div>
        </section>

        <VineyardGrid />
        
        <Legacy />
        
        <Ritual />
      </main>

      <footer className="py-12 border-t border-neutral-900 text-center bg-obsidian">
        <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-600">
          © {new Date().getFullYear()} Cheezyfingvz. El legado perdura.
        </p>
      </footer>
    </div>
  );
}

export default App;
