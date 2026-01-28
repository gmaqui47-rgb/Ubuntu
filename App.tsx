import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ubuntuQuestions } from './data/ubuntuQuestions';
import { bookQuestions } from './data/bookQuestions';
import { GameState, Question, Difficulty, QuizCategory } from './types';
import CategorySelectionScreen from './components/CategorySelectionScreen';
import DifficultyScreen from './components/DifficultyScreen';
import QuestionCard from './components/QuestionCard';
import ResultScreen from './components/ResultScreen';
import { Volume2, VolumeX } from 'lucide-react';

const QUIZ_LENGTH = 10;

// URLs de áudio estáveis (Wikimedia Commons)
const AUDIO_URLS = {
  bgm: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Gymnopedie_No_1.ogg', // Erik Satie - Gymnopédie No. 1
  correct: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Sound_Effect_-_Bell_Small_001.ogg',
  wrong: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Pop_sound_effect.ogg', // Som sutil de "pop" para erro
  click: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Button_Click_Sound_Effect.ogg'
};

const questionSets = {
  ubuntu: ubuntuQuestions,
  books: bookQuestions,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.CATEGORY_SELECTION);
  const [selectedCategory, setSelectedCategory] = useState<QuizCategory | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [isMarathonMode, setIsMarathonMode] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // Refs para os objetos de áudio
  const audioRefs = useRef<{
    bgm: HTMLAudioElement | null;
    correct: HTMLAudioElement | null;
    wrong: HTMLAudioElement | null;
    click: HTMLAudioElement | null;
  }>({ bgm: null, correct: null, wrong: null, click: null });

  // Inicialização do áudio
  useEffect(() => {
    audioRefs.current.bgm = new Audio(AUDIO_URLS.bgm);
    audioRefs.current.bgm.loop = true;
    audioRefs.current.bgm.volume = 0.3; // Volume baixo para ambiente zen

    audioRefs.current.correct = new Audio(AUDIO_URLS.correct);
    audioRefs.current.correct.volume = 0.4;

    audioRefs.current.wrong = new Audio(AUDIO_URLS.wrong);
    audioRefs.current.wrong.volume = 0.3;

    audioRefs.current.click = new Audio(AUDIO_URLS.click);
    audioRefs.current.click.volume = 0.2;

    return () => {
      // Limpeza básica
      if (audioRefs.current.bgm) {
        audioRefs.current.bgm.pause();
        audioRefs.current.bgm = null;
      }
    };
  }, []);

  const toggleMusic = useCallback(() => {
    const bgm = audioRefs.current.bgm;
    if (bgm) {
      if (isMusicPlaying) {
        bgm.pause();
      } else {
        bgm.play().catch(e => console.log("Interação necessária para tocar áudio:", e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  }, [isMusicPlaying]);

  const playSfx = useCallback((type: 'correct' | 'wrong' | 'click') => {
    const audio = audioRefs.current[type];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, []);

  const shuffleQuestions = (questions: Question[]) => {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleStartMarathon = useCallback(() => {
    const allQuestions = [...ubuntuQuestions, ...bookQuestions];
    setCurrentQuestions(shuffleQuestions(allQuestions));
    setIsMarathonMode(true);
    setGameState(GameState.PLAYING);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
  }, []);

  const handleSelectCategory = useCallback((category: QuizCategory) => {
    playSfx('click');
    if (category.id === 'marathon') {
      handleStartMarathon();
    } else {
      setSelectedCategory(category);
      setGameState(GameState.DIFFICULTY_SELECTION);
    }
  }, [handleStartMarathon, playSfx]);

  const handleBackToCategory = useCallback(() => {
    playSfx('click');
    setGameState(GameState.CATEGORY_SELECTION);
    setSelectedCategory(null);
  }, [playSfx]);

  const handleStartQuiz = useCallback((difficulty: Difficulty) => {
    playSfx('click');
    if (!selectedCategory || selectedCategory.id === 'marathon') return;

    const questions = questionSets[selectedCategory.id];
    const filteredQuestions = questions.filter(q => q.difficulty === difficulty);
    const quizQuestions = shuffleQuestions(filteredQuestions).slice(0, QUIZ_LENGTH);

    setCurrentQuestions(quizQuestions);
    setGameState(GameState.PLAYING);
    setIsMarathonMode(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
  }, [selectedCategory, playSfx]);

  const handleRestartQuiz = useCallback(() => {
    playSfx('click');
    setGameState(GameState.CATEGORY_SELECTION);
    setCurrentQuestions([]);
    setSelectedCategory(null);
    setIsMarathonMode(false);
  }, [playSfx]);

  const handleAnswerSelect = useCallback((answer: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    playSfx('click');

    const correct = currentQuestions[currentQuestionIndex].correctAnswer === answer;
    setIsAnswerCorrect(correct);
    
    // Tocar efeito sonoro de resultado com leve atraso
    setTimeout(() => {
      playSfx(correct ? 'correct' : 'wrong');
    }, 100);

    if (correct) {
      setScore(prevScore => prevScore + 1);
    }
  }, [currentQuestionIndex, selectedAnswer, currentQuestions, playSfx]);

  const handleNextQuestion = useCallback(() => {
    playSfx('click');
    if (isMarathonMode && isAnswerCorrect === false) {
      setGameState(GameState.FINISHED);
      return;
    }
    
    const isLastQuestion = currentQuestionIndex >= currentQuestions.length - 1;

    if (!isLastQuestion) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setSelectedAnswer(null);
      setIsAnswerCorrect(null);
    } else {
      if (isMarathonMode) {
        // Reshuffle and continue marathon
        const allQuestions = [...ubuntuQuestions, ...bookQuestions];
        setCurrentQuestions(shuffleQuestions(allQuestions));
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setIsAnswerCorrect(null);
      } else {
        setGameState(GameState.FINISHED);
      }
    }
  }, [currentQuestionIndex, currentQuestions, isAnswerCorrect, isMarathonMode, playSfx]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.DIFFICULTY_SELECTION:
        return <DifficultyScreen onStart={handleStartQuiz} onBack={handleBackToCategory} category={selectedCategory} />;
      case GameState.PLAYING:
        const currentQuestion = currentQuestions[currentQuestionIndex];
        return (
          <QuestionCard
            question={currentQuestion}
            onAnswerSelect={handleAnswerSelect}
            selectedAnswer={selectedAnswer}
            isAnswerCorrect={isAnswerCorrect}
            onNext={handleNextQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={currentQuestions.length}
            isMarathonMode={isMarathonMode}
            score={score}
          />
        );
      case GameState.FINISHED:
        return (
          <ResultScreen
            score={score}
            totalQuestions={currentQuestions.length}
            onRestart={handleRestartQuiz}
            isMarathonMode={isMarathonMode}
          />
        );
      case GameState.CATEGORY_SELECTION:
      default:
        return <CategorySelectionScreen onSelectCategory={handleSelectCategory} />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Music Toggle Button */}
      <button
        onClick={toggleMusic}
        className="absolute top-4 right-4 z-50 p-3 bg-slate-800/50 backdrop-blur-sm rounded-full text-cyan-400 hover:bg-slate-700/50 hover:text-cyan-300 transition-all duration-300 shadow-lg border border-slate-700/50"
        title={isMusicPlaying ? "Pausar Música" : "Tocar Música"}
        aria-label={isMusicPlaying ? "Pausar Música" : "Tocar Música"}
      >
        {isMusicPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      <main className="w-full max-w-2xl mx-auto z-10">
        {renderContent()}
      </main>
      <footer className="text-center text-slate-500 mt-8 text-sm z-10">
        <p>Criado para inspirar um momento de calma e reflexão.</p>
      </footer>
    </div>
  );
};

export default App;