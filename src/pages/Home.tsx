import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Play, Trophy, BookOpen, Clock, Brain, LineChart } from "lucide-react";

import { Difficulty } from "@/lib/types";
import { getHighScores } from "@/lib/storage";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import heroImg from "@/assets/quiz-hero.jpg";
import Footer from "@/components/Footer";

type Category = {
  key: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
};

export default function Home() {
  const navigate = useNavigate();
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>("medium");
  const highScores = getHighScores().slice(0, 5);

  const handleStartQuiz = () => {
    navigate("/quiz", { state: { difficulty: selectedDifficulty } });
  };

  const difficultyOptions: {
    value: Difficulty;
    label: string;
    description: string;
  }[] = [
    { value: "easy", label: "Easy", description: "Perfect for beginners" },
    { value: "medium", label: "Medium", description: "Balanced challenge" },
    { value: "hard", label: "Hard", description: "For quiz masters" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <Hero
        heroImageSrc={heroImg}
        onPrimaryCTA={handleStartQuiz}
        onSecondaryCTA={() => (window.location.href = "#categories")}
      />

      <main className="px-6 md:px-10 pb-16">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-2 rounded-[22px] border border-black/10 bg-[#efefe7] p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Start Your Quiz
            </h2>
            <p className="text-black/60 mt-1">
              Pick a difficulty and jump right into a 10-question round.
            </p>

            <div className="mt-6">
              <label className="block text-sm font-medium text-black mb-3">
                Choose Difficulty Level
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {difficultyOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedDifficulty(option.value)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200
                      ${
                        selectedDifficulty === option.value
                          ? "border-black bg-white/80 shadow-sm"
                          : "border-black/10 hover:border-black/30 bg-white/60"
                      }`}
                    aria-pressed={selectedDifficulty === option.value}
                  >
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-black/60">
                      {option.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleStartQuiz}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-black text-white px-6 py-3"
            >
              <Play className="w-4 h-4" />
              Start Quiz
            </button>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { title: "Answer", desc: "10 curated MCQs per round" },
                { title: "Review", desc: "Instant explanations & tips" },
                { title: "Improve", desc: "Track speed & accuracy" },
              ].map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl bg-white/70 border border-black/10 p-4"
                >
                  <div className="font-semibold">{s.title}</div>
                  <div className="text-sm text-black/60">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <h3 className="text-lg font-semibold">High Scores</h3>
              </div>
              <Link
                to="/leaderboard"
                className="text-sm underline underline-offset-4 hover:opacity-80"
              >
                View Leaderboard
              </Link>
            </div>

            {highScores.length > 0 ? (
              <div className="space-y-3">
                {highScores.map((score, index) => (
                  <div
                    key={score.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#efefe7]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white text-xs">
                        {index + 1}
                      </span>
                      <div>
                        <div className="text-sm font-medium">
                          {score.score}/{score.total}
                        </div>
                        <div className="text-xs text-black/60 capitalize">
                          {score.difficulty}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {score.percentage}%
                      </div>
                      <div className="text-xs text-black/60">
                        {Math.round(score.totalTime / 1000)}s
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <Trophy className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p className="text-sm text-black/60">
                  No high scores yet. Take your first quiz!
                </p>
              </div>
            )}

            <Link
              to="/leaderboard"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full border border-black/10 px-4 py-2 hover:bg-black/5"
            >
              <Trophy className="w-4 h-4" />
              Open Full Leaderboard
            </Link>
          </div>
        </section>

        <section id="practice" className="max-w-6xl mx-auto mt-14">
          <div className="rounded-[22px] bg-black text-white p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold">
                Practice smarter, not longer
              </h3>
              <p className="text-white/80 mt-1">
                Timed rounds, adaptive difficulty, and instant explanations help
                you improve faster.
              </p>
              <button
                onClick={handleStartQuiz}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3"
              >
                <Play className="w-4 h-4" />
                Start a 10-question round
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: "Accuracy", v: "85%" },
                { k: "Avg Time", v: "12s" },
                { k: "Streak", v: "7🔥" },
              ].map((m) => (
                <div key={m.k} className="rounded-xl bg-white/10 p-4">
                  <div className="text-sm opacity-80">{m.k}</div>
                  <div className="text-xl font-semibold">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="max-w-6xl mx-auto mt-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <BookOpen className="w-5 h-5" />,
                title: "Curated content",
                desc: "Every question is vetted to teach, not trick.",
              },
              {
                icon: <Clock className="w-5 h-5" />,
                title: "Built for schedules",
                desc: "Practice in short, effective sessions.",
              },
              {
                icon: <LineChart className="w-5 h-5" />,
                title: "Real insights",
                desc: "Understand weaknesses and track progress.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-[22px] border border-black/10 bg-white p-6"
              >
                <div className="rounded-xl bg-black/5 inline-flex p-2">
                  {f.icon}
                </div>
                <div className="mt-3 font-semibold">{f.title}</div>
                <div className="text-sm text-black/60">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
