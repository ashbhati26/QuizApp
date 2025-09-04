import React from "react";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Clock,
  LineChart,
  LogIn,
  Play,
} from "lucide-react";

type Feature = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

type HeroProps = {
  logoText?: string;
  nav?: { label: string; href: string }[];
  onSignUp?: () => void;
  onPrimaryCTA?: () => void;
  onSecondaryCTA?: () => void;
  heroImageSrc: string;
};

const features: Feature[] = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Rich Question Bank",
    desc: "Curated MCQs across Math, Science, Tech & more.",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Timed & Adaptive",
    desc: "Smart timers and difficulty that adjust to you.",
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: "Progress Insights",
    desc: "Track accuracy, speed, streaks and weak areas.",
  },
  {
    icon: <Brain className="w-5 h-5" />,
    title: "Step-by-step Explain",
    desc: "Clear solutions that build real understanding.",
  },
];

export default function Hero({
  onPrimaryCTA,
  onSecondaryCTA,
  heroImageSrc,
}: HeroProps) {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 px-6 md:px-10 pb-8">
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Master Every Topic with
            <br className="hidden md:block" /> Fast, Fun Quizzes
          </h1>

          <p className="mt-4 text-base md:text-lg text-black/60 max-w-xl">
            Practice smarter with adaptive questions, instant explanations, and
            real progress insights. Built for students and lifelong learners
            preparing for exams, interviews, and beyond.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <button
              onClick={onPrimaryCTA}
              className="inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-3 text-sm md:text-base"
            >
              <Play className="w-4 h-4" />
              Start Practicing
            </button>
            <button
              onClick={onSecondaryCTA}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm md:text-base hover:bg-black/5"
            >
              Explore Collection
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-[22px] overflow-hidden bg-black/5">
          <img
            src={heroImageSrc}
            alt="Quiz preview"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="px-6 md:px-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-4 rounded-2xl bg-[#efefe7] px-4 md:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="rounded-xl bg-white/70 border border-black/10 p-2">
                  {f.icon}
                </div>
                <div>
                  <div className="font-semibold text-sm">{f.title}</div>
                  <div className="text-xs text-black/60">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-black text-white grid place-items-center">
            <ArrowUpRight className="w-9 h-9" />
          </div>
        </div>
      </div>
    </section>
  );
}
