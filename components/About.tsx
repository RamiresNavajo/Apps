import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 px-6 max-w-4xl mx-auto animate-fade-in">
      <div className="glass-panel p-12 rounded-sm">
        <h1 className="font-serif text-4xl mb-8 text-white">Sobre o Amares AI</h1>
        <div className="space-y-6 font-serif text-lg text-slate-300 leading-relaxed">
          <p>
            <strong className="text-white">Amares</strong> é um projeto dedicado a capturar a efemeridade dos sentimentos humanos através da tecnologia.
          </p>
          <p>
            Inspirado profundamente no acervo e na estética sensível do site <a href="http://www.amares.love" target="_blank" rel="noreferrer" className="text-amares-accent hover:text-white underline decoration-1 underline-offset-4">amares.love</a>, 
            esta aplicação utiliza Inteligência Artificial Generativa (Gemini) para compor novos versos, contos e haicais que nunca existiram antes, mas que carregam a alma da literatura romântica e existencialista em Língua Portuguesa.
          </p>
          <p>
            Cada texto gerado é único, uma onda que quebra na praia apenas uma vez.
          </p>
          
          <div className="mt-12 pt-12 border-t border-slate-700">
            <p className="font-sans text-xs uppercase tracking-widest text-slate-500">
              Tecnologias utilizadas
            </p>
            <div className="flex gap-4 mt-4 text-sm text-slate-400">
              <span>React</span> &bull;
              <span>Tailwind CSS</span> &bull;
              <span>Google Gemini API</span> &bull;
              <span>TypeScript</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};