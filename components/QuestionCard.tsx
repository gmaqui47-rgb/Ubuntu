
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
  isAnswerCorrect: boolean | null;
  onNext: () => void;
  questionNumber: number;
  totalQuestions: number;
  isMarathonMode?: boolean;
  score?: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswerSelect,
  selectedAnswer,
  isAnswerCorrect,
  onNext,
  questionNumber,
  totalQuestions,
  isMarathonMode = false,
  score = 0,
}) => {
  const getButtonClass = (option: string) => {
    if (selectedAnswer === null) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === selectedAnswer) {
      return isAnswerCorrect ? 'bg-green-600' : 'bg-red-600';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-600';
    }
    return 'bg-slate-700 opacity-50 cursor-not-allowed';
  };

  const nextButtonText = () => {
    if (isMarathonMode) {
      return isAnswerCorrect === false ? 'Ver Pontuação' : 'Próxima Pergunta';
    }
    return questionNumber === totalQuestions ? 'Ver Resultados' : 'Próxima Pergunta';
  };


  return (
    <div className="bg-slate-800 p-6 sm:p-8 rounded-xl shadow-2xl animate-fade-in">
      <div className="mb-6">
        <p className="text-cyan-400 font-semibold mb-2">
          {isMarathonMode ? `Pontuação: ${score}` : `Pergunta ${questionNumber} de ${totalQuestions}`}
        </p>
        {!isMarathonMode && (
            <div className="w-full bg-slate-700 rounded-full h-1.5 my-4">
              <div 
                className="bg-cyan-500 h-1.5 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
              ></div>
            </div>
          )}
        <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{question.question}</h2>
      </div>

      <div className="space-y-4 mb-6">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswerSelect(option)}
            disabled={selectedAnswer !== null}
            className={`w-full text-left p-4 rounded-lg transition-all duration-300 text-lg ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>

      {selectedAnswer && (
        <div className="bg-slate-900 p-4 rounded-lg animate-fade-in-up">
          <p className={`font-bold text-xl mb-2 ${isAnswerCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {isAnswerCorrect ? 'Correto!' : 'Reflexão...'}
          </p>
          <p className="text-slate-300">{question.explanation}</p>
          <button
            onClick={onNext}
            className="mt-6 w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
          >
            {nextButtonText()}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;