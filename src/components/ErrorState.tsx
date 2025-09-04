import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryText?: string;
}

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We encountered an error while loading the quiz. Please try again.',
  onRetry,
  retryText = 'Try Again',
}: ErrorStateProps) {
  return (
    <div className="rounded-[22px] border border-black/10 bg-white p-8 text-center">
      <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-4">
        <AlertTriangle className="w-8 h-8 text-red-600" />
      </div>

      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-black/60 mb-6 max-w-md mx-auto">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-full bg-black text-white px-6 py-3 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
          aria-label={retryText}
        >
          <RefreshCw className="w-4 h-4" />
          {retryText}
        </button>
      )}
    </div>
  );
}
