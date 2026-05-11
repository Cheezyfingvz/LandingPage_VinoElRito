import BarraNav from './components/BarraNav';
import Hero from './components/Hero';
import GrillaVinedos from './components/GrillaVinedos';
import Legado from './components/Legado';
import Ritual from './components/Ritual';
import LineaDeTiempo from './components/LineaDeTiempo';
import Catas from './components/Catas';
import BarraEstadisticas from './components/BarraEstadisticas';
import PieDeslizante from './components/PieDeslizante';
import CajonVino from './components/CajonVino';
import SuperposicionRuido from './components/SuperposicionRuido';
import ProgresoScroll from './components/ProgresoScroll';
import VolverArriba from './components/VolverArriba';
import DivisorSeccion from './components/DivisorSeccion';
import { ProveedorCajonVino } from './context/ProveedorCajonVino';
import { enlacesNav } from './data/navegacion';

function App() {
  const anio = new Date().getFullYear();

  return (
    <ProveedorCajonVino>
      <div className="min-h-screen bg-obsidian text-neutral-200 font-sans selection:bg-burgundy-light selection:text-white">
        <SuperposicionRuido />
        <ProgresoScroll />
        <BarraNav />

        <main>
          <Hero />

          <DivisorSeccion />

          <section id="terroir" className="py-24 max-w-4xl mx-auto px-6 text-center">
            <p className="text-xl md:text-2xl font-serif text-neutral-300 leading-relaxed italic opacity-80">
              &ldquo;En la confluencia de la cordillera y el mar bravío, encontramos la oscuridad necesaria para crear la luz. Este es nuestro sacramento.&rdquo;
            </p>
            <div className="mt-8 w-[1px] h-24 bg-neutral-800 mx-auto" />
          </section>

          <DivisorSeccion invertir />

          <GrillaVinedos />

          <DivisorSeccion />

          <Legado />

          <DivisorSeccion invertir />

          <BarraEstadisticas />

          <DivisorSeccion />

          <LineaDeTiempo />

          <DivisorSeccion />

          <Ritual />

          <DivisorSeccion invertir />

          <Catas />
        </main>

        <PieDeslizante />

        <footer className="py-16 border-t border-neutral-900 bg-obsidian">
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div className="flex flex-col items-start gap-4">
                <span className="text-lg font-serif text-gold-DEFAULT tracking-[0.2em] uppercase">El Rito</span>
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 leading-loose max-w-xs">
                  Vinos que trascienden el tiempo. Forjados en las sombras de la cordillera.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-sans">Navegar</span>
                {enlacesNav.map((enlace) => (
                  <a
                    key={enlace.nombre}
                    href={enlace.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = enlace.href.slice(1);
                      const el = document.getElementById(id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[11px] uppercase tracking-[0.25em] text-neutral-500 hover:text-gold-DEFAULT transition-colors duration-500 font-sans"
                  >
                    {enlace.nombre}
                  </a>
                ))}
              </div>
              <div className="flex flex-col items-start gap-4">
                <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-sans">Conectar</span>
                <div className="flex gap-6">
                  {[
                    { nombre: 'IG', etiqueta: 'Instagram' },
                    { nombre: 'X', etiqueta: 'X / Twitter' },
                    { nombre: 'FB', etiqueta: 'Facebook' },
                  ].map((red) => (
                    <a
                      key={red.nombre}
                      href="#"
                      aria-label={red.etiqueta}
                      className="text-[11px] uppercase tracking-[0.25em] text-neutral-600 hover:text-gold-DEFAULT transition-colors duration-500 font-sans border border-neutral-800 px-3 py-2"
                    >
                      {red.nombre}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-neutral-900 pt-8 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-700">
                &copy; {anio} Cheezyfingvz. El legado perdura.
              </p>
            </div>
          </div>
        </footer>

        <CajonVino />
        <VolverArriba />
      </div>
    </ProveedorCajonVino>
  );
}

export default App;
