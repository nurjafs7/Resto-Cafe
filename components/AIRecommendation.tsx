import React, { useState } from 'react';
import { Sparkles, Send, Bot, RefreshCw } from 'lucide-react';
import { getGeminiRecommendation } from '../services/geminiService';
import { RecommendationState } from '../types';

export const AIRecommendation: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [state, setState] = useState<RecommendationState>(RecommendationState.IDLE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setState(RecommendationState.LOADING);
    setResponse('');
    
    try {
      const result = await getGeminiRecommendation(prompt);
      setResponse(result);
      setState(RecommendationState.SUCCESS);
    } catch (err) {
      setResponse("Maaf, terjadi kesalahan. Silakan coba lagi.");
      setState(RecommendationState.ERROR);
    }
  };

  const suggestions = [
    "Sesuatu yang manis untuk cuaca hujan",
    "Makanan berat yang tidak pedas",
    "Kopi yang kuat untuk begadang",
    "Dessert paling populer apa?"
  ];

  return (
    <div className="flex flex-col md:flex-row gap-12 items-center">
      {/* Text Side */}
      <div className="w-full md:w-1/2">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-coffee-800 rounded-full text-gold-500 text-sm font-bold mb-6">
          <Sparkles size={16} />
          <span>ASISTEN RASA BERBASIS AI</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
          Bingung Mau <br />
          <span className="text-gold-500">Pesan Apa?</span>
        </h2>
        <p className="text-coffee-200 text-lg mb-8 leading-relaxed">
          Biarkan AI cerdas kami membantu Anda memilih menu yang sempurna sesuai suasana hati dan selera Anda saat ini.
        </p>
        
        <div className="hidden md:flex flex-wrap gap-3">
          {suggestions.map((text, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(text)}
              className="px-4 py-2 rounded-full border border-coffee-700 hover:bg-coffee-800 hover:border-gold-500 text-coffee-300 hover:text-white transition-all text-sm"
            >
              "{text}"
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Card Side */}
      <div className="w-full md:w-1/2">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold-500 to-coffee-600"></div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-coffee-100 rounded-full flex items-center justify-center text-coffee-700">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="text-coffee-900 font-bold text-lg">Asisten Senja</h3>
              <p className="text-coffee-500 text-xs">Siap membantu memilih menu</p>
            </div>
          </div>

          <div className="bg-coffee-50 rounded-2xl p-4 min-h-[120px] mb-6 text-coffee-800">
             {state === RecommendationState.IDLE && (
               <p className="text-coffee-400 italic text-center mt-8">
                 "Halo! Ceritakan apa yang sedang kamu inginkan, aku akan pilihkan menu terbaik untukmu..."
               </p>
             )}
             {state === RecommendationState.LOADING && (
               <div className="flex flex-col items-center justify-center h-full gap-3 py-4">
                 <RefreshCw className="animate-spin text-gold-500" size={24} />
                 <span className="text-sm text-coffee-500">Sedang mencari menu yang cocok...</span>
               </div>
             )}
             {(state === RecommendationState.SUCCESS || state === RecommendationState.ERROR) && (
               <div className="prose prose-sm prose-p:text-coffee-800">
                 {response}
               </div>
             )}
          </div>

          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Contoh: Saya ingin kopi yang creamy..."
              className="w-full bg-coffee-50 border border-coffee-200 text-coffee-900 pl-4 pr-12 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all placeholder:text-coffee-300"
            />
            <button
              type="submit"
              disabled={state === RecommendationState.LOADING || !prompt.trim()}
              className="absolute right-2 top-2 p-2 bg-coffee-800 text-white rounded-lg hover:bg-coffee-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};