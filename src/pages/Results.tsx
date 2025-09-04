import { useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Trophy, RotateCcw, Home, Clock, Target, Award } from 'lucide-react';
import type { QuizState, QuizResult, Difficulty } from '@/lib/types';
import { saveHighScore, isHighScore } from '@/lib/storage';
import Header from '@/components/Header';
import OptionsList from '@/components/OptionsList';

function coerceResult(input: unknown): (QuizState & { totalTime: number }) | null {
  if (!input || typeof input !== 'object') return null;
  const s = input as Partial<QuizState & { totalTime: number }>;
  if (!Array.isArray(s.questions) || !s.questions.length) return null;
  if (!s.answers || typeof s.answers !== 'object') return null;
  return {
    ...(s as QuizState),
    totalTime: typeof s.totalTime === 'number' ? s.totalTime : 0,
  };
}

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  const stateFromNav = (location.state as { quizResult?: unknown; difficulty?: Difficulty } | null) || null;
  const raw = stateFromNav?.quizResult ?? (() => {
    const cached = sessionStorage.getItem('lastQuizResult');
    return cached ? JSON.parse(cached) : null;
  })();

  const safeState = useMemo(() => coerceResult(raw), [raw]);
  const difficulty = (stateFromNav?.difficulty ??
    (sessionStorage.getItem('lastDifficulty') as Difficulty | null) ??
    'medium') as Difficulty;

  const result = useMemo<QuizResult | null>(() => {
    if (!safeState) return null;
    const answers = Object.values(safeState.answers);
    const score = answers.filter(a => a.isCorrect).length;
    const total = safeState.questions.length;
    const percentage = Math.round((score / Math.max(total, 1)) * 100);

    return {
      score,
      total,
      percentage,
      answers,
      questions: safeState.questions,
      totalTime: safeState.totalTime ?? 0,
      difficulty,
    };
  }, [safeState, difficulty]);

  useEffect(() => {
    if (safeState) {
      sessionStorage.setItem('lastQuizResult', JSON.stringify(safeState));
      sessionStorage.setItem('lastDifficulty', difficulty);
    }
  }, [safeState, difficulty]);

  useEffect(() => {
    if (!result) return;
    if (isHighScore(result.percentage, result.totalTime)) {
      saveHighScore({
        date: new Date().toISOString(),
        score: result.score,
        total: result.total,
        percentage: result.percentage,
        difficulty: result.difficulty!,
        totalTime: result.totalTime,
      });
    }
  }, [result]);

  const handleRestart = () => {
    navigate('/quiz', { state: { difficulty } });
  };
  const handleHome = () => navigate('/');

  if (!result) {
    return (
      <div className="min-h-screen w-full bg-[#f7efe4]">
        <Header />
        <main className="px-4 sm:px-6 md:px-10 py-8">
          <div className="mx-auto max-w-2xl rounded-[22px] border border-black/10 bg-white p-6 sm:p-8 text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">No Results Available</h2>
            <p className="text-black/60 mb-5 sm:mb-6">
              We couldn’t find your quiz results. Please start a new quiz.
            </p>
            <button
              onClick={handleHome}
              className="inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-3"
            >
              <Home className="h-4 w-4" />
              Return Home
            </button>
          </div>
        </main>
      </div>
    );
  }

  const formatTime = (ms: number) => {
    const secs = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  const scoreColor = (p: number) =>
    p >= 80 ? 'text-green-600' : p >= 60 ? 'text-indigo-600' : 'text-red-600';
  const badgeColor = (ok: boolean) =>
    ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
  const tileBorder = (ok: boolean) =>
    ok ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50';

  const scoreMessage = (p: number) => {
    if (p === 100) return 'Perfect! Outstanding performance!';
    if (p >= 90) return 'Excellent! You really know your stuff!';
    if (p >= 80) return 'Great job! Very impressive!';
    if (p >= 70) return 'Good work! Keep it up!';
    if (p >= 60) return 'Not bad! Room for improvement!';
    return "Keep practicing! You'll do better next time!";
  };

  return (
    <div className="min-h-screen w-full bg-[#f7efe4]">
      <Header difficulty={difficulty} />

      <main className="px-4 sm:px-6 md:px-10 py-6 sm:py-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="rounded-[22px] border border-black/10 bg-[#efefe7] p-6 sm:p-8 text-center">
            <div className="mx-auto mb-5 sm:mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-black text-white">
              <Trophy className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
            <h1 className="mb-2 text-2xl sm:text-3xl font-semibold">Quiz Complete!</h1>
            <p className="text-base sm:text-lg text-black/70">{scoreMessage(result.percentage)}</p>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5 text-center">
                <div className="mx-auto mb-2 sm:mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-black/5">
                  <Target className="h-5 w-5" />
                </div>
                <div className={`mb-1 text-2xl sm:text-3xl font-bold ${scoreColor(result.percentage)}`}>
                  {result.score}/{result.total}
                </div>
                <div className="text-xs sm:text-sm text-black/60">Score</div>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5 text-center">
                <div className="mx-auto mb-2 sm:mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-black/5">
                  <Award className="h-5 w-5" />
                </div>
                <div className={`mb-1 text-2xl sm:text-3xl font-bold ${scoreColor(result.percentage)}`}>
                  {result.percentage}%
                </div>
                <div className="text-xs sm:text-sm text-black/60">Accuracy</div>
              </div>

              <div className="rounded-2xl border border-black/10 bg-white p-4 sm:p-5 text-center">
                <div className="mx-auto mb-2 sm:mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-black/5">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="mb-1 text-2xl sm:text-3xl font-bold">{formatTime(result.totalTime)}</div>
                <div className="text-xs sm:text-sm text-black/60">Total Time</div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-full bg-black text-white px-5 sm:px-6 py-3"
              >
                <RotateCcw className="h-4 w-4" />
                Restart Quiz
              </button>
              <button
                onClick={handleHome}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 sm:px-6 py-3 hover:bg-black/5"
              >
                <Home className="h-4 w-4" />
                Return Home
              </button>
            </div>
          </section>

          <section className="rounded-[22px] border border-black/10 bg-white p-4 sm:p-6">
            <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-semibold">Question Breakdown</h2>

            <div className="space-y-4 sm:space-y-6">
              {result.questions.map((question, index) => {
                const a = result.answers.find(x => x.questionId === question.id);
                const ok = !!a?.isCorrect;

                return (
                  <div
                    key={question.id ?? `${index}`}
                    className={`rounded-xl border p-4 sm:p-6 ${tileBorder(ok)}`}
                  >
                    <div className="mb-3 sm:mb-4 flex items-start gap-3 sm:gap-4">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium ${
                          ok ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                        }`}
                      >
                        {index + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="mb-1 font-medium break-words">{question.question}</h3>
                        {question.category && (
                          <span className="text-xs sm:text-sm text-black/60">{question.category}</span>
                        )}
                      </div>

                      <div className={`shrink-0 px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${badgeColor(ok)}`}>
                        {ok ? 'Correct' : 'Incorrect'}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <OptionsList
                        options={question.options}
                        selectedIndex={a?.selectedIndex}
                        correctIndex={question.correctIndex}
                        showCorrect
                        onSelect={() => {}}
                        disabled
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
