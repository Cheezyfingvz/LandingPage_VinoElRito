export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-[#050505]">
      
      {/* Background Image Setup mimicking the reference. */}
      {/* Using bounded background size to keep it HD without stretching, and mix-blend-screen to make its black box vanish into our #050505 background */}
      <div className="absolute inset-0 z-0 flex items-center justify-start md:justify-center lg:justify-start lg:pl-[10%]">
        <div 
          className="w-[150%] md:w-[700px] h-[700px] bg-center bg-no-repeat opacity-[0.95] animate-slow-zoom mix-blend-screen" 
          style={{ 
            backgroundImage: "url('/bg-hero-pinterest.jpg')",
            backgroundSize: "contain",
            filter: "contrast(1.8) brightness(0.5) saturate(1.2)",
            maskImage: "radial-gradient(circle at center, black 35%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 35%, transparent 60%)"
          }}>
        </div>
      </div>
      
      {/* Gradient Fades for depth - intensified on the right side for the text to pop */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-[#050505]/30 to-[#050505]/90"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent opacity-90"></div>

      {/* Main Content mimicking the provided image - aligned to the right half */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-16 flex justify-end">
        
        {/* We fix the width to match the layout in the image, left-aligning the text inside it */}
        <div className="w-full md:w-[60%] lg:w-[45%] flex flex-col items-start text-left mt-24 mb-32 xl:my-0 pb-16">
          
          <div className="overflow-hidden-mask mb-6">
            <span className="inline-block text-[11px] md:text-sm font-display uppercase tracking-[0.5em] text-neutral-300 font-semibold animate-mask-up" style={{ animationDelay: '0.4s' }}>
              Iniciado
            </span>
          </div>
          
          <div className="overflow-hidden-mask mb-8">
            <h1 className="inline-block text-3xl sm:text-4xl lg:text-[44px] font-display text-white uppercase tracking-[0.35em] font-normal leading-tight animate-mask-up whitespace-nowrap" style={{ animationDelay: '0.6s' }}>
              Siente<br className="hidden sm:block" /> La Leyenda
            </h1>
          </div>
          
          <p className="text-[13px] md:text-[14px] font-sans font-medium tracking-[0.02em] text-[#cccccc] leading-relaxed mb-10 max-w-[420px] animate-blur-fade" style={{ animationDelay: '1s' }}>
            Más que una copa de vino, es el susurro de una historia que nace en la oscuridad de nuestras bodegas.<br className="hidden md:block"/> Un legado custodiado por el tiempo, donde cada nota revela el secreto mejor guardado de la tierra.
          </p>

          {/* The elegant outlined button from the reference */}
          <button className="border border-white hover:bg-white hover:text-black transition-colors duration-[1200ms] ease-sacro px-8 py-[10px] text-[13px] font-sans font-medium text-white bg-transparent animate-blur-fade" style={{ animationDelay: '1.2s' }}>
            Descubre los vinos
          </button>

        </div>
      </div>

      {/* Bottom navigation bar matching the reference image layout */}
      <div className="absolute bottom-0 left-0 right-0 w-full bg-gradient-to-t from-[#050505] to-transparent z-20 pb-8 pt-16 animate-reveal-up" style={{ animationDelay: '1.2s' }}>
         <div className="max-w-[1400px] mx-auto flex flex-wrap justify-center sm:justify-between items-center text-[9px] md:text-[10px] text-neutral-400 font-display uppercase tracking-[0.4em] font-bold px-6 lg:px-16 gap-x-6 gap-y-4">
            <span className="hover:text-white hover:scale-105 transition-all duration-500 cursor-pointer text-white">RESERVA</span>
            <span className="hover:text-white hover:scale-105 transition-all duration-500 cursor-pointer">BLACK BLEND</span>
            <span className="hover:text-white hover:scale-105 transition-all duration-500 cursor-pointer">OCCULTIST'S CHOICE</span>
            <span className="hover:text-white hover:scale-105 transition-all duration-500 cursor-pointer">RESERVA ESPECIAL</span>
            <span className="hover:text-white hover:scale-105 transition-all duration-500 cursor-pointer">RESERVA PRIVADA</span>
         </div>
      </div>
      
    </section>
  );
}
