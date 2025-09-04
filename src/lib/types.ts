export type Difficulty = 'easy' | 'medium' | 'hard';

export interface RawTriviaItem {
  category: string;
  type: 'multiple';
  difficulty: Difficulty;
  question: string; 
  correct_answer: string;
  incorrect_answers: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  category?: string;
  difficulty?: Difficulty;
}

export interface Answer {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpent?: number;
}

export interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<string, Answer>;
  completed: boolean;
  startTime: number;
  totalTime?: number;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  answers: Answer[];
  questions: QuizQuestion[];
  totalTime: number;
  difficulty?: Difficulty;
}

export interface HighScore {
  id: string;
  date: string;
  score: number;
  total: number;
  percentage: number;
  difficulty: Difficulty;
  totalTime: number;
}

export interface TriviaAPIResponse {
  response_code: number;
  results: RawTriviaItem[];
}