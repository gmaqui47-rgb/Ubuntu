import React from 'react';
import { Handshake, ArrowLeft } from 'lucide-react';
import { Difficulty, QuizCategory } from '../types';

interface DifficultyScreenProps {
  onStart: (difficulty: Difficulty) => void;
  onBack: () => void;
  category: QuizCategory | null;
}

const DifficultyScreen: React.FC<DifficultyScreenProps> = ({ onStart, onBack, category }) => {
  return (
    <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl shadow-2xl text-center animate-fade-in-down w-full">
      <button 
        onClick={onBack} 
        className="absolute top-4 left-4 text-slate-400 hover:text-cyan-400 transition-colors"
        aria-label="Voltar para seleção de categoria"
      >
        <ArrowLeft size={28} />
      </button>

      <div className="flex justify-center items-center mb-4">
        <Handshake size={60} className="text-cyan-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]" />
      </div>
      <h1 className="text-4xl font-bold text-cyan-300 mb-2 tracking-tight">{category?.name}</h1>
      <p className="text-slate-300 text-lg mb-8">Selecione o nível de dificuldade para começar.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
         <button
          onClick={() => onStart(Difficulty.EASY)}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20"
        >
          Fácil
        </button>
        <button
          onClick={() => onStart(Difficulty.MEDIUM)}
          className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20"
        >
          Médio
        </button>
        <button
          onClick={() => onStart(Difficulty.HARD)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-500/20"
        >
          Difícil
        </button>
      </div>
    </div>
  );
};

export default DifficultyScreen;
