import { RawTriviaItem, QuizQuestion, Difficulty, TriviaAPIResponse } from './types';
import { decodeUrl, sanitizeText } from './decodeHtml';
import { shuffleOptions } from './shuffle';

const TRIVIA_API_BASE = 'https://opentdb.com/api.php';

export async function fetchTrivia(
  amount = 10, 
  difficulty?: Difficulty
): Promise<QuizQuestion[]> {
  try {
    const params = new URLSearchParams({
      amount: amount.toString(),
      type: 'multiple',
      encode: 'url3986'
    });
    
    if (difficulty) {
      params.append('difficulty', difficulty);
    }
    
    const response = await fetch(`${TRIVIA_API_BASE}?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: TriviaAPIResponse = await response.json();
    
    if (data.response_code !== 0 || !data.results?.length) {
      throw new Error('No trivia questions received from API');
    }
    
    return normalizeQuestions(data.results);
  } catch (error) {
    console.error('Failed to fetch trivia from API:', error);
    return loadLocalQuestions();
  }
}

async function loadLocalQuestions(): Promise<QuizQuestion[]> {
  try {
    const response = await fetch('/data/questions.json');
    
    if (!response.ok) {
      throw new Error('Failed to load local questions');
    }
    
    const questions: QuizQuestion[] = await response.json();
    return questions.map(q => ({
      ...q,
      id: q.id || crypto.randomUUID()
    }));
  } catch (error) {
    console.error('Failed to load local questions:', error);

    return getFallbackQuestions();
  }
}

function normalizeQuestions(rawQuestions: RawTriviaItem[]): QuizQuestion[] {
  return rawQuestions.map((item, index) => {
    const question = sanitizeText(decodeUrl(item.question));
    const correctAnswer = sanitizeText(decodeUrl(item.correct_answer));
    const incorrectAnswers = item.incorrect_answers.map(answer => 
      sanitizeText(decodeUrl(answer))
    );
    
    const allOptions = [correctAnswer, ...incorrectAnswers];
    const { shuffledOptions, newCorrectIndex } = shuffleOptions(allOptions, 0);
    
    return {
      id: `q-${index}-${Date.now()}`,
      question,
      options: shuffledOptions,
      correctIndex: newCorrectIndex,
      category: item.category,
      difficulty: item.difficulty
    };
  });
}

function getFallbackQuestions(): QuizQuestion[] {
  return [
    {
      id: 'fallback-1',
      question: 'What is the capital of France?',
      options: ['Paris', 'London', 'Berlin', 'Madrid'],
      correctIndex: 0,
      difficulty: 'easy'
    },
    {
      id: 'fallback-2',
      question: 'Which programming language is primarily used for web browsers?',
      options: ['Python', 'Java', 'JavaScript', 'C++'],
      correctIndex: 2,
      difficulty: 'easy'
    },
    {
      id: 'fallback-3',
      question: 'What is the largest planet in our solar system?',
      options: ['Earth', 'Jupiter', 'Saturn', 'Neptune'],
      correctIndex: 1,
      difficulty: 'medium'
    },
    {
      id: 'fallback-4',
      question: 'In what year was the first iPhone released?',
      options: ['2006', '2007', '2008', '2009'],
      correctIndex: 1,
      difficulty: 'medium'
    },
    {
      id: 'fallback-5',
      question: 'Which element has the chemical symbol "O"?',
      options: ['Gold', 'Silver', 'Oxygen', 'Osmium'],
      correctIndex: 2,
      difficulty: 'easy'
    }
  ];
}