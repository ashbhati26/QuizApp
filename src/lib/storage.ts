import { HighScore } from './types';

const HIGH_SCORES_KEY = 'quiz-app-high-scores';
const MAX_HIGH_SCORES = 10;

export function saveHighScore(score: Omit<HighScore, 'id'>): void {
  try {
    const highScores = getHighScores();
    const newScore: HighScore = {
      ...score,
      id: crypto.randomUUID(),
    };
    
    highScores.push(newScore);
    highScores.sort((a, b) => {
      if (a.percentage !== b.percentage) {
        return b.percentage - a.percentage;
      }
      return a.totalTime - b.totalTime;
    });

    const topScores = highScores.slice(0, MAX_HIGH_SCORES);
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(topScores));
  } catch (error) {
    console.error('Failed to save high score:', error);
  }
}

export function getHighScores(): HighScore[] {
  try {
    const stored = localStorage.getItem(HIGH_SCORES_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to get high scores:', error);
    return [];
  }
}

export function clearHighScores(): void {
  try {
    localStorage.removeItem(HIGH_SCORES_KEY);
  } catch (error) {
    console.error('Failed to clear high scores:', error);
  }
}

export function isHighScore(percentage: number, totalTime: number): boolean {
  const highScores = getHighScores();
  
  if (highScores.length < MAX_HIGH_SCORES) {
    return true;
  }
  
  const lowestScore = highScores[highScores.length - 1];
  return percentage > lowestScore.percentage || 
         (percentage === lowestScore.percentage && totalTime < lowestScore.totalTime);
}
