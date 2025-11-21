import React, { useState } from 'react';
import { ContentType, Mood, GeneratedContent } from '../types';
import { generateCreativePiece } from '../services/geminiService';
import { Loader2, Share2, RefreshCcw, Heart } from 'lucide-react';

export const Creator: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<Mood>(Mood.OCEAN);
  const [selectedType, setSelectedType] = useState<ContentType>(ContentType.POEM);
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generateCreativePiece(selectedType, selectedMood);
      setContent(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-12 flex flex-col md:flex-row gap-8 max-w-7xl mx-auto">
      
      {/* Controls Panel */}
      <div className="w-full md:w-1/3 animate-fade-in">
        <div className="glass-panel p-8 rounded-lg sticky top-24">
          <h2 className="font-serif text-3xl mb-6 text-white italic">Inspiração</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-400 mb-3">Sentimento</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Mood).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`p-3 text-sm text-left transition-all border ${
                      selectedMood === mood
                        ? 'border-white bg-white/10 text-white'
                        : 'border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-400 mb-3">Formato</label>
              <div className="flex gap-2">
                {Object.values(ContentType).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`flex-1 py-2 text-sm transition-all border-b-2 ${
                      selectedType === type
                        ? 'border-white text-white'
                        : 'border-transparent text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full mt-4 bg-white text-amares-dark py-4 font-sans uppercase tracking-widest text-sm font-bold hover:bg-slate-200 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin w-4 h-4" /> : <SparklesIcon />}
              Criar Arte
            </button>
          </div>
        </div>
      </div>

      {/* Display Area */}
      <div className="w-full md:w-2/3 min-h-[500px] flex items-center justify-center">
        {isLoading ? (
          <div className="text-center space-y-4 opacity-50 animate-pulse">
            <div className="w-12 h-12 border-t-2 border-white rounded-full animate-spin mx-auto"></div>
            <p className="font-serif italic text-xl">Consultando as musas...</p>
          </div>
        ) : content ? (
          <div className="w-full animate-fade-in">
            <div className="bg-slate-900/40 p-8 md:p-16 rounded-sm border border-white/5 relative shadow-2xl">
              {/* Decorative Quote Mark */}
              <div className="absolute top-8 left-8 text-6xl text-white/5 font-serif">"</div>
              
              <div className="text-center space-y-2 mb-10">
                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{content.mood} &bull; {content.type}</span>
                <h1 className="font-serif text-4xl md:text-5xl text-white">{content.title}</h1>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-slate-500 to-transparent mx-auto pt-4"></div>
              </div>

              <div className="font-serif text-xl md:text-2xl text-slate-200 leading-loose whitespace-pre-line text-center max-w-2xl mx-auto">
                {content.body}
              </div>

              <div className="mt-12 flex justify-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                <button className="p-2 hover:text-white text-slate-400 transition-colors" title="Salvar">
                   <Heart className="w-5 h-5" />
                </button>
                 <button className="p-2 hover:text-white text-slate-400 transition-colors" title="Copiar" onClick={() => navigator.clipboard.writeText(`${content.title}\n\n${content.body}`)}>
                   <Share2 className="w-5 h-5" />
                </button>
                <button className="p-2 hover:text-white text-slate-400 transition-colors" title="Gerar Outro" onClick={handleGenerate}>
                   <RefreshCcw className="w-5 h-5" />
                </button>
              </div>
              
              <div className="text-center mt-8">
                <p className="text-[10px] uppercase tracking-widest text-slate-600">
                  Inspirado em amares.love &bull; {content.date}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-slate-500 space-y-4 max-w-md">
            <FeatherIcon className="w-12 h-12 mx-auto opacity-20" />
            <p className="font-serif text-2xl italic opacity-50">
              "O papel em branco é a tempestade antes do verso."
            </p>
            <p className="text-sm font-sans opacity-40">Selecione um sentimento e crie algo único.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 3v4"/><path d="M3 5h4"/><path d="M3 9h4"/></svg>
)

const FeatherIcon = ({ className }: { className?: string }) => (
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" x2="2" y1="8" y2="22"/><line x1="17.5" x2="9" y1="15" y2="15"/></svg>
)