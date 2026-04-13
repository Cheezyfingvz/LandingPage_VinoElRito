export interface Vineyard {
  id: number;
  name: string;
  region: string;
  description: string;
  link: string;
  image?: string;
}

export default function VineyardCard({ vineyard }: { vineyard: Vineyard }) {
  return (
    <div className="group relative border border-[#1a1a1a] bg-[#050505] p-10 md:p-14 overflow-hidden cursor-pointer w-full h-[500px] flex flex-col justify-end">
      
      {/* Background Image Layer */}
      {vineyard.image && (
        <div className="absolute inset-0 z-0 overflow-hidden">
           <div 
             className="absolute inset-0 bg-cover bg-center transition-all duration-[2000ms] ease-out transform group-hover:scale-110 opacity-30 group-hover:opacity-60 saturate-0 group-hover:saturate-50"
             style={{ backgroundImage: `url('${vineyard.image}')` }}
           ></div>
           
           {/* Dark Overlays for depth */}
           <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-10 transition-opacity duration-1000 group-hover:opacity-80"></div>
           <div className="absolute inset-0 bg-obsidian/40 z-10 mix-blend-overlay"></div>
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-20 flex flex-col items-start translate-y-8 group-hover:translate-y-0 transition-transform duration-[1200ms] ease-sacro">
        <span className="text-[9px] uppercase tracking-[0.4em] font-sans text-neutral-400 mb-5 inline-block group-hover:text-gold-light transition-colors duration-[1200ms]">
          {vineyard.region}
        </span>
        
        <h3 className="text-2xl md:text-3xl font-display text-white mb-6 tracking-[0.25em] font-light uppercase group-hover:scale-[1.02] transform origin-left transition-transform duration-1000 ease-out">
          {vineyard.name}
        </h3>
        
        <p className="text-xs font-sans text-neutral-300 font-light leading-relaxed mb-8 opacity-0 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-[1200ms] delay-150">
          {vineyard.description}
        </p>

        {/* Action link style */}
        <div className="w-full h-[1px] bg-[#222222] group-hover:bg-gold-DEFAULT/50 transition-colors duration-[1200ms] relative">
           <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[9px] tracking-[0.3em] uppercase font-sans text-gold-DEFAULT opacity-0 blur-sm group-hover:blur-none group-hover:opacity-100 transition-all duration-[1200ms] translate-x-8 group-hover:translate-x-0 pr-4 bg-transparent pl-4">
             Adentrarse
           </div>
        </div>
      </div>
    </div>
  );
}
