import React from 'react';
import { Handshake, BookOpen, Infinity } from 'lucide-react';
import { QuizCategory } from '../types';

interface CategorySelectionScreenProps {
  onSelectCategory: (category: QuizCategory) => void;
}

const categories: QuizCategory[] = [
  {
    id: 'ubuntu',
    name: 'Ubuntu',
    description: 'Um quiz sobre conexão, humanidade e reflexão.',
  },
  {
    id: 'books',
    name: 'Livros de Filosofia',
    description: 'Teste seus conhecimentos sobre as grandes obras.',
  },
  {
    id: 'marathon',
    name: 'Maratona',
    description: 'Responda sem parar até errar. Um teste de resistência.',
  },
];

const CategoryButton: React.FC<{ category: QuizCategory, icon: React.ReactNode, onClick: () => void }> = ({ category, icon, onClick }) => (
  <button
    onClick={onClick}
    className="bg-slate-800 border border-slate-700 p-6 rounded-lg text-left w-full transition-all duration-300 hover:bg-slate-700/50 hover:border-cyan-500 transform hover:-translate-y-1"
  >
    <div className="flex items-center gap-4">
      <div className="bg-slate-900 p-3 rounded-lg">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-cyan-300">{category.name}</h3>
        <p className="text-slate-400">{category.description}</p>
      </div>
    </div>
  </button>
);

const CategorySelectionScreen: React.FC<CategorySelectionScreenProps> = ({ onSelectCategory }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl shadow-2xl text-center animate-fade-in-down">
      <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Bem-vindo ao Ubuntu</h1>
      <p className="text-slate-300 text-lg mb-8">Escolha um quiz para começar a refletir.</p>

      <div className="space-y-4">
        <CategoryButton
          category={categories[0]}
          icon={<Handshake size={32} className="text-cyan-400" />}
          onClick={() => onSelectCategory(categories[0])}
        />
        <CategoryButton
          category={categories[1]}
          icon={<BookOpen size={32} className="text-teal-400" />}
          onClick={() => onSelectCategory(categories[1])}
        />
        <CategoryButton
          category={categories[2]}
          icon={<Infinity size={32} className="text-amber-400" />}
          onClick={() => onSelectCategory(categories[2])}
        />
      </div>
    </div>
  );
};

export default CategorySelectionScreen;
