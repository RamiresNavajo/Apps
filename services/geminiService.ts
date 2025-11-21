import { GoogleGenAI, Type } from "@google/genai";
import { ContentType, Mood, GeneratedContent } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCreativePiece = async (
  type: ContentType,
  mood: Mood
): Promise<GeneratedContent> => {
  
  const prompt = `
    Você é um poeta e escritor luso-brasileiro contemporâneo, inspirado no estilo do site 'amares.love'. 
    Sua escrita é profunda, emotiva, imagética e elegante.
    
    Tarefa: Escreva um(a) ${type === ContentType.POEM ? 'Poema' : type === ContentType.HAIKU ? 'Haikai' : 'Micro-conto'} 
    sobre o sentimento ou tema: "${mood}".
    
    Diretrizes:
    - Use metáforas ligadas ao mar, à natureza, ao tempo e ao amor.
    - Evite clichês. Seja visceral, mas belo.
    - Título deve ser curto e evocativo.
    - O corpo do texto deve ter formatação de estrofes (se poema) usando quebras de linha (\n).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            body: { type: Type.STRING, description: "O conteúdo criativo completo com quebras de linha" },
          },
          required: ["title", "body"]
        }
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("No response text from Gemini");
    
    const parsed = JSON.parse(jsonStr);

    return {
      id: crypto.randomUUID(),
      title: parsed.title,
      body: parsed.body,
      mood: mood,
      type: type,
      date: new Date().toLocaleDateString('pt-BR')
    };

  } catch (error) {
    console.error("Error generating content:", error);
    // Fallback content in case of API failure or empty key
    return {
      id: 'error-fallback',
      title: 'O Silêncio das Marés',
      body: 'As ondas quebraram antes de chegar à praia.\nÀs vezes, o silêncio é a única resposta que o mar nos dá.\n(Por favor, verifique sua conexão ou tente novamente).',
      mood: mood,
      type: type,
      date: new Date().toLocaleDateString('pt-BR')
    };
  }
};