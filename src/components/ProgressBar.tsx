interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export default function ProgressBar({ current, total, className = '' }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">
          Question {current} of {total}
        </span>
        <span className="text-sm text-black/60">{percentage}%</span>
      </div>

      <div className="w-full h-3 rounded-full bg-black/10 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-black transition-all"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`Progress: ${current} of ${total} questions completed`}
        />
      </div>
    </div>
  );
}
