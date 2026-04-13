import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-sacro pt-2 ${
        scrolled ? 'backdrop-blur-md bg-obsidian/80 border-b border-burgundy-dark py-4' : 'bg-transparent py-6'
      }`}
    >
      {/* Removed max-w-7xl to let the navbar occupy the full width, adjusting padding to push items outwards */}
      <div className="w-full px-8 md:px-16 lg:px-24 xl:px-[10%] h-12 flex items-center justify-between">
        <div className="text-xl font-serif text-gold-DEFAULT tracking-[0.2em] uppercase font-bold relative group cursor-pointer overflow-hidden-mask">
          El Rito
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-DEFAULT transform scale-x-0 origin-left transition-transform duration-700 ease-sacro group-hover:scale-x-100"></div>
        </div>
        <ul className="flex space-x-12 hidden md:flex">
          {[
            { name: 'Legado', href: '#legado' },
            { name: 'El Terroir', href: '#terroir' },
            { name: 'Colección', href: '#coleccion' },
            { name: 'Ritual', href: '#ritual' }
          ].map((item) => (
            <li key={item.name}>
              <a 
                href={item.href}
                className="text-xs uppercase tracking-widest text-neutral-400 hover:text-gold-DEFAULT transition-colors duration-500 cursor-pointer"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden text-gold-DEFAULT cursor-pointer">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </div>
      </div>
    </nav>
  );
}
