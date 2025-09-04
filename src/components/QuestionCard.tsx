import { QuizQuestion } from '@/lib/types';
import { HelpCircle } from 'lucide-react';

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  showDifficulty?: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  showDifficulty = false,
}: QuestionCardProps) {
  const items: string[] = [
    `Question ${questionNumber}`,
    `Total ${totalQuestions}`,
  ];

  if (question.category) items.push(question.category);
  if (showDifficulty && question.difficulty) items.push(capitalize(question.difficulty));

  return (
    <div className="rounded-[22px] border border-black/10 bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-black/5">
          <HelpCircle className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <ul className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-black/60">
            {items.map((txt, i) => (
              <li
                key={i}
                className="relative max-w-full truncate before:mx-2 before:content-['•'] first:before:hidden"
                title={txt}
              >
                <span className="align-middle">{txt}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-lg sm:text-xl font-semibold leading-relaxed break-words">
            {question.question}
          </h2>
        </div>
      </div>
    </div>
  );
}

function capitalize(s?: string) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}
