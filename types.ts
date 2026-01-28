export enum Difficulty {
  EASY = 'Fácil',
  MEDIUM = 'Médio',
  HARD = 'Difícil',
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: Difficulty;
}

export enum GameState {
  CATEGORY_SELECTION,
  DIFFICULTY_SELECTION,
  PLAYING,
  FINISHED,
}

export type QuizCategory = {
  id: 'ubuntu' | 'books' | 'marathon';
  name: string;
  description: string;
};
