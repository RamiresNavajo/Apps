import React from 'react';
import { NavigationItem } from '../types';
import { BookOpen, Feather, Sparkles } from 'lucide-react';

interface NavProps {
  activeView: string;
  setView: (view: string) => void;
}

export const Nav: React.FC<NavProps> = ({ activeView, setView }) => {
  const items: NavigationItem[] = [
    { label: 'Início', id: 'home' },
    { label: 'Criar', id: 'create' },
    { label: 'Sobre', id: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 glass-panel border-b-0 border-b-slate-800">
      <div 
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => setView('home')}
      >
        <Feather className="w-6 h-6 text-amares-accent" />
        <span className="font-serif text-2xl font-semibold tracking-wide text-white">Amares</span>
      </div>

      <div className="flex gap-6">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`font-sans text-sm tracking-widest uppercase transition-all duration-300 ${
              activeView === item.id 
                ? 'text-white border-b border-white pb-1' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};