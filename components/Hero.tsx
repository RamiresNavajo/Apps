import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/id/1050/1920/1080')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-amares-dark via-transparent to-amares-dark"></div>
      </div>

      <div className="z-10 max-w-4xl mx-auto space-y-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-amares-accent text-xs tracking-[0.2em] uppercase">
          <Sparkles className="w-3 h-3" />
          <span>Poesia Gerada por IA</span>
        </div>
        
        <h1 className="font-serif text-6xl md:text-8xl text-white leading-tight">
          Onde o amor encontra <br />
          <span className="italic text-amares-accent">a profundidade.</span>
        </h1>
        
        <p className="font-sans text-slate-300 max-w-xl mx-auto leading-relaxed text-lg">
          Inspirado na essência de amares.love. Uma coleção infinita de sentimentos, 
          poemas e contos reimaginados pela inteligência artificial.
        </p>

        <div className="pt-8">
          <button 
            onClick={onStart}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-sm border border-white/20 transition-all hover:border-white/50"
          >
            <div className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full opacity-10"></div>
            <span className="relative font-sans text-sm uppercase tracking-[0.2em] text-white group-hover:text-white">
              Escrever Novo Verso
            </span>
          </button>
        </div>
      </div>
      
      {/* Decorative abstract elements */}
      <div className="absolute bottom-20 animate-float opacity-20 pointer-events-none">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      </div>
    </section>
  );
};