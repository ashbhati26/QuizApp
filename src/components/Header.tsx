import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import { Brain, Trophy } from "lucide-react";
import type { Difficulty } from "@/lib/types";

interface HeaderProps {
  difficulty?: Difficulty;
  onOpenHighScores?: () => void;
}

const difficultyPill: Record<Difficulty, string> = {
  easy: "bg-green-100 text-green-700 border-green-200",
  medium: "bg-indigo-100 text-indigo-700 border-indigo-200",
  hard: "bg-red-100 text-red-700 border-red-200",
};

export default function Header({ difficulty, onOpenHighScores }: HeaderProps) {
  return (
    <>
      <header className="fixed top-0 z-50 w-full py-3 lg:py-4">
        <div className="px-6 md:px-10">
          <div className="mx-auto max-w-6xl rounded-[22px] border border-black/10 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/50">
            <div className="flex items-center justify-between px-3 py-2 md:py-3 md:px-4">
              <div className="flex items-center gap-3">
                <Link
                  to="/"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-black"
                >
                  <Brain className="h-6 w-6 text-white" />
                </Link>
                <div className="min-w-0">
                  <Link
                    to="/"
                    className="block font-semibold text-lg md:text-xl truncate"
                  >
                    QuizMaster
                  </Link>
                  <p className="text-xs text-black/60">Test your knowledge</p>
                </div>
              </div>

              {difficulty && (
                <span
                  className={twMerge(
                    "hidden md:inline px-3 py-1 rounded-full text-xs font-medium border capitalize",
                    difficultyPill[difficulty]
                  )}
                  aria-label={`Difficulty: ${difficulty}`}
                >
                  {difficulty}
                </span>
              )}

              <div className="flex items-center gap-2 md:gap-3">
                {difficulty && (
                  <span
                    className={twMerge(
                      "md:hidden px-3 py-1 rounded-full text-xs font-medium border capitalize",
                      difficultyPill[difficulty]
                    )}
                  >
                    {difficulty}
                  </span>
                )}

                <Link
                  to="/leaderboard"
                  onClick={(e) => {
                    if (onOpenHighScores) {
                      e.preventDefault();
                      onOpenHighScores();
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-sm hover:bg-black/5"
                >
                  <Trophy className="h-4 w-4" />
                  <span className="hidden sm:inline">High Scores</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="pb-[86px] md:pb-[96px]" />
    </>
  );
}
