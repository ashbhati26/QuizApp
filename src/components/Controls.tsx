import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';

interface ControlsProps {
  canGoBack: boolean;
  canGoNext: boolean;
  isLastQuestion: boolean;
  hasSelectedAnswer: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  disabled?: boolean;
}

export default function Controls({
  canGoBack,
  canGoNext,
  isLastQuestion,
  hasSelectedAnswer,
  onPrevious,
  onNext,
  onFinish,
  disabled = false,
}: ControlsProps) {
  const baseBtn =
    'inline-flex items-center gap-2 rounded-full px-5 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40';
  const secondary =
    'border border-black/10 bg-white hover:bg-black/5 disabled:opacity-50 disabled:cursor-not-allowed';
  const primary =
    'bg-black text-white hover:opacity-90 disabled:bg-black/40 disabled:cursor-not-allowed';

  return (
    <div className="flex items-center justify-between gap-4">
      <button
        onClick={onPrevious}
        disabled={!canGoBack || disabled}
        className={`${baseBtn} ${secondary}`}
        aria-label="Previous question"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </button>

      <div className="flex gap-3">
        {isLastQuestion ? (
          <button
            onClick={onFinish}
            disabled={!hasSelectedAnswer || disabled}
            className={`${baseBtn} ${primary}`}
            aria-label="Finish quiz"
          >
            <Flag className="w-4 h-4" />
            Finish Quiz
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={(!hasSelectedAnswer && canGoNext) || !canGoNext || disabled}
            className={`${baseBtn} ${primary}`}
            aria-label="Next question"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
