
import React, { useState } from 'react';
import { Share2 } from 'lucide-react';

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  isMarathonMode?: boolean;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, totalQuestions, onRestart, isMarathonMode = false }) => {
  const [copied, setCopied] = useState(false);
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getResultMessage = () => {
    if (percentage === 100) {
      return "Sua mente está afiada como a navalha de Ockham. Uma jornada de reflexão impecável!";
    }
    if (percentage >= 70) {
      return "Um excelente resultado! Sua busca pelo conhecimento é inspiradora.";
    }
    if (percentage >= 40) {
      return "Bom trabalho! Cada pergunta é uma porta para um novo pensamento. Continue curioso.";
    }
    return "A jornada do conhecimento não tem a ver com o destino, mas com o caminho. Cada passo é valioso.";
  };

  const getMarathonResultMessage = () => {
    if (score >= 30) return "Uma performance digna de um mestre Zen! Sua resistência filosófica é impressionante.";
    if (score >= 15) return "Você tem a persistência de Sísifo, mas com resultados muito mais gratificantes. Continue assim!";
    if (score >= 5) return "Uma ótima sequência! A cada resposta, um novo horizonte se abre.";
    return "Uma jornada começa com um único passo. Sua maratona de reflexão começou bem!";
  };

  const handleShare = async () => {
    const resultMessage = isMarathonMode ? getMarathonResultMessage() : getResultMessage();
    const shareText = isMarathonMode 
      ? `Fiz ${score} pontos na Maratona Filosófica do Ubuntu!\n\n"${resultMessage}"\n\nTeste sua resistência também!`
      : `Refleti no Ubuntu - Quiz Filosófico Zen e acertei ${score} de ${totalQuestions} perguntas!\n\n"${resultMessage}"\n\nTeste seus conhecimentos também!`;
    
    const shareData = {
      title: 'Meu Resultado no Ubuntu Quiz',
      text: shareText,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Erro ao compartilhar:', err);
      }
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }).catch(err => {
        console.error('Falha ao copiar texto: ', err);
      });
    }
  };


  return (
    <div className="bg-slate-800 p-8 rounded-xl shadow-2xl text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-cyan-300 mb-4">
        {isMarathonMode ? 'Fim da Maratona' : 'Jornada Concluída'}
      </h2>
      
      {isMarathonMode ? (
        <p className="text-slate-300 text-xl mb-6">
          Sua pontuação final foi: <span className="text-amber-400 font-bold text-3xl">{score}</span>
        </p>
      ) : (
        <>
          <p className="text-slate-300 text-xl mb-6">
            Você acertou <span className="text-cyan-400 font-bold text-2xl">{score}</span> de{' '}
            <span className="text-cyan-400 font-bold text-2xl">{totalQuestions}</span> perguntas.
          </p>
          <div className="w-full bg-slate-700 rounded-full h-4 mb-6">
            <div 
              className="bg-cyan-500 h-4 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </>
      )}
      
      <p className="text-slate-400 italic text-lg mb-8">
        {isMarathonMode ? getMarathonResultMessage() : getResultMessage()}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onRestart}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20"
        >
          Refletir Novamente
        </button>
        <button
          onClick={handleShare}
          className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-slate-500/20 flex items-center justify-center"
        >
          <Share2 className="inline-block mr-2 h-6 w-6" />
          {copied ? 'Copiado!' : 'Compartilhar'}
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
