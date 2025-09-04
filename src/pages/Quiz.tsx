import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import type { QuizState, QuizQuestion, Answer, Difficulty } from '@/lib/types';
import { fetchTrivia } from '@/lib/api';
import Header from '@/components/Header';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';
import OptionsList from '@/components/OptionsList';
import Spinner from '@/components/Spinner';
import ErrorState from '@/components/ErrorState';

export default function Quiz() {
  const navigate = useNavigate();
  const location = useLocation();
  const difficulty = (location.state?.difficulty as Difficulty) || 'medium';

  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    loadQuiz();
  }, []);

  useEffect(() => {
    if (!quizState || quizState.completed) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [quizState]);

  useEffect(() => {
    if (!quizState) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [quizState?.currentIndex]);

  const loadQuiz = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const raw = await fetchTrivia(10, difficulty);
      if (raw.length === 0) throw new Error('No questions available');

      const questions: QuizQuestion[] = raw.map(q => ({
        ...q,
        category: safeDecode(q.category),
      }));

      setQuizState({
        questions,
        currentIndex: 0,
        answers: {},
        completed: false,
        startTime: Date.now(),
      });
    } catch (err) {
      console.error('Failed to load quiz:', err);
      setError(err instanceof Error ? err.message : 'Failed to load quiz questions');
    } finally {
      setIsLoading(false);
    }
  };

  const safeDecode = (s?: string) => {
    if (!s) return '';
    try {

      const maybe = decodeURIComponent(s);
      return maybe;
    } catch {
      return s;
    }
  };

  const formatTime = (ms: number) => {
    const secs = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const currentQuestion = useMemo(() => {
    if (!quizState) return null;
    return quizState.questions[quizState.currentIndex];
  }, [quizState]);

  const currentAnswer = useMemo(() => {
    if (!quizState || !currentQuestion) return null;
    return quizState.answers[currentQuestion.id] || null;
  }, [quizState, currentQuestion]);

  const canGoBack = !!quizState && quizState.currentIndex > 0;
  const canGoNext = !!quizState && quizState.currentIndex < quizState.questions.length - 1;
  const isLastQuestion = !!quizState && quizState.currentIndex === quizState.questions.length - 1;
  const hasSelectedAnswer = !!currentAnswer;

  const handleOptionSelect = (selectedIndex: number) => {
    if (!quizState || !currentQuestion) return;

    const isCorrect = selectedIndex === currentQuestion.correctIndex;
    const answer: Answer = { questionId: currentQuestion.id, selectedIndex, isCorrect };

    setQuizState(prev =>
      prev
        ? {
            ...prev,
            answers: { ...prev.answers, [currentQuestion.id]: answer },
          }
        : prev
    );
  };

  const handlePrevious = () => {
    if (!canGoBack || !quizState) return;
    setQuizState(prev => (prev ? { ...prev, currentIndex: prev.currentIndex - 1 } : prev));
  };

  const handleNext = () => {
    if (!canGoNext || !quizState || !hasSelectedAnswer) return;
    setQuizState(prev => (prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev));
  };

  const handleFinish = () => {
    if (!quizState || !hasSelectedAnswer) return;
    const totalTime = Date.now() - quizState.startTime;
    const finalState = { ...quizState, completed: true, totalTime };
    navigate('/results', { state: { quizResult: finalState, difficulty } });
  };

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (quizState && !quizState.completed) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [quizState]);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Header difficulty={difficulty} />
        <main className="px-4 sm:px-6 md:px-10 py-6 md:py-8">
          <div className="max-w-4xl mx-auto rounded-[22px] border border-black/10 bg-white p-8 sm:p-12">
            <Spinner size="lg" text="Loading quiz questions..." />
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Header difficulty={difficulty} />
        <main className="px-4 sm:px-6 md:px-10 py-6 md:py-8">
          <div className="max-w-4xl mx-auto rounded-[22px] border border-black/10 bg-white p-6 sm:p-8">
            <ErrorState title="Failed to Load Quiz" message={error} onRetry={loadQuiz} retryText="Retry Loading" />
          </div>
        </main>
      </div>
    );
  }

  if (!quizState || !currentQuestion) {
    return (
      <div className="min-h-screen">
        <Header difficulty={difficulty} />
        <main className="px-4 sm:px-6 md:px-10 py-6 md:py-8">
          <div className="max-w-4xl mx-auto rounded-[22px] border border-black/10 bg-white p-6 sm:p-8">
            <ErrorState
              title="Quiz Not Available"
              message="Unable to display quiz questions."
              onRetry={() => navigate('/')}
              retryText="Return Home"
            />
          </div>
        </main>
      </div>
    );
  }

  const elapsed = now - quizState.startTime;

  return (
    <div className="min-h-screen">
      <Header difficulty={difficulty} />

      <main className="px-4 sm:px-6 md:px-10 py-6 md:py-8">
        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
          <div className="rounded-[22px] border border-black/10 bg-[#efefe7] p-4 sm:p-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full bg-white/80 border border-black/10 text-xs sm:text-sm capitalize">
                {difficulty}
              </span>
              <span className="text-xs sm:text-sm text-black/70">
                Question <strong>{quizState.currentIndex + 1}</strong> / {quizState.questions.length}
              </span>
              {currentQuestion.category && (
                <span className="hidden sm:inline text-xs sm:text-sm text-black/60">• {safeDecode(currentQuestion.category)}</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <Clock className="w-4 h-4 opacity-70" />
              <span>{formatTime(elapsed)}</span>
            </div>
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-3 sm:p-4">
            <ProgressBar current={quizState.currentIndex + 1} total={quizState.questions.length} />
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white">
            <QuestionCard
              question={{ ...currentQuestion, category: safeDecode(currentQuestion.category) } as QuizQuestion}
              questionNumber={quizState.currentIndex + 1}
              totalQuestions={quizState.questions.length}
            />
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-4 sm:p-6">
            <OptionsList
              options={currentQuestion.options}
              selectedIndex={currentAnswer?.selectedIndex}
              onSelect={handleOptionSelect}
            />
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-4 sm:p-6">
            <div className="sticky bottom-4 sm:static bg-white/80 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-0 rounded-2xl p-2 sm:p-0">
              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={!canGoBack}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm sm:text-base
                  ${canGoBack ? 'border-black/10 hover:bg-black/5' : 'border-black/10 opacity-50 cursor-not-allowed'}`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                {!isLastQuestion ? (
                  <button
                    onClick={handleNext}
                    disabled={!canGoNext || !hasSelectedAnswer}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-white text-sm sm:text-base
                      ${!canGoNext || !hasSelectedAnswer ? 'bg-black/40 cursor-not-allowed' : 'bg-black hover:opacity-90'}`}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    disabled={!hasSelectedAnswer}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-white text-sm sm:text-base
                      ${!hasSelectedAnswer ? 'bg-black/40 cursor-not-allowed' : 'bg-black hover:opacity-90'}`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Finish Quiz
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
