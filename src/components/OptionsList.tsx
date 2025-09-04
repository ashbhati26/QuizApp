import { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';

interface OptionsListProps {
  options: string[];
  selectedIndex?: number;
  correctIndex?: number;
  showCorrect?: boolean;
  onSelect: (index: number) => void;
  disabled?: boolean;
}

export default function OptionsList({
  options,
  selectedIndex,
  correctIndex,
  showCorrect = false,
  onSelect,
  disabled = false,
}: OptionsListProps) {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setFocusedIndex(prev => (prev === null ? 0 : Math.min(prev + 1, options.length - 1)));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setFocusedIndex(prev => (prev === null ? 0 : Math.max(prev - 1, 0)));
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (focusedIndex !== null) onSelect(focusedIndex);
          break;
        case 'Escape':
          setFocusedIndex(null);
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, options.length, onSelect, disabled]);

  const getClasses = (index: number) => {
    const base =
      'w-full text-left rounded-2xl border px-4 py-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40';
    const neutral = 'border-black/10 bg-white hover:bg-[#efefe7]';
    const selected = 'border-black bg-[#efefe7]';
    const correct = 'border-green-200 bg-green-50';
    const incorrect = 'border-red-200 bg-red-50';

    if (disabled && showCorrect) {
      if (index === correctIndex) return `${base} ${correct}`;
      if (index === selectedIndex && index !== correctIndex) return `${base} ${incorrect}`;
      return `${base} ${neutral}`;
    }
    if (index === selectedIndex) return `${base} ${selected}`;
    return `${base} ${neutral}`;
  };

  const renderIcon = (index: number) => {
    if (!disabled || !showCorrect) return null;
    if (index === correctIndex) {
      return <Check className="w-5 h-5 text-green-600 ml-3" aria-hidden="true" />;
    }
    if (index === selectedIndex && index !== correctIndex) {
      return <X className="w-5 h-5 text-red-600 ml-3" aria-hidden="true" />;
    }
    return null;
  };

  return (
    <div className="space-y-3" role="radiogroup" aria-label="Answer options">
      {options.map((option, index) => (
        <button
          key={index}
          className={`${getClasses(index)} ${focusedIndex === index ? 'ring-2 ring-black/30' : ''}`}
          onClick={() => !disabled && onSelect(index)}
          onFocus={() => setFocusedIndex(index)}
          onBlur={() => setFocusedIndex(null)}
          disabled={disabled}
          role="radio"
          aria-checked={index === selectedIndex}
          aria-describedby={showCorrect ? `option-${index}-result` : undefined}
        >
          <div className="flex items-center">
            <span className="flex items-center justify-center w-8 h-8 bg-black/5 rounded-full text-sm font-medium mr-3 flex-shrink-0">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="flex-1">{option}</span>
            {renderIcon(index)}
          </div>

          {showCorrect && (
            <span id={`option-${index}-result`} className="sr-only">
              {index === correctIndex
                ? 'Correct answer'
                : index === selectedIndex && index !== correctIndex
                ? 'Incorrect answer'
                : ''}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
