import React, { useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Creator } from './components/Creator';
import { About } from './components/About';

const App: React.FC = () => {
  const [view, setView] = useState<string>('home');

  return (
    <div className="min-h-screen bg-amares-dark text-slate-100 selection:bg-amares-accent selection:text-amares-dark">
      {/* Background Noise/Texture Overlay */}
      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      <Nav activeView={view} setView={setView} />
      
      <main className="transition-opacity duration-500">
        {view === 'home' && <Hero onStart={() => setView('create')} />}
        {view === 'create' && <Creator />}
        {view === 'about' && <About />}
      </main>
      
      <footer className="py-8 text-center opacity-40 font-sans text-[10px] uppercase tracking-widest hover:opacity-80 transition-opacity">
        <p>&copy; {new Date().getFullYear()} Amares AI Project. Tribute to amares.love.</p>
      </footer>
    </div>
  );
};

export default App;