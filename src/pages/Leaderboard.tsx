// src/pages/Leaderboard.tsx
import { useMemo, useState } from "react";
import { Download, Trash2, Trophy, Clock, ChevronUp, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import { getHighScores, clearHighScores } from "@/lib/storage";
import type { Difficulty } from "@/lib/types";
import { Link } from "react-router-dom";

type HS = {
  id?: string;
  date: string;
  score: number;
  total: number;
  percentage: number;
  difficulty: Difficulty;
  totalTime: number;
};

const DIFF_TABS: (Difficulty | "all")[] = ["all", "easy", "medium", "hard"];
const SORTS = [
  { key: "percentage", label: "Percentage" },
  { key: "totalTime", label: "Time" },
  { key: "date", label: "Date" },
] as const;

export default function Leaderboard() {
  const [difficulty, setDifficulty] = useState<(typeof DIFF_TABS)[number]>("all");
  const [sortKey, setSortKey] = useState<(typeof SORTS)[number]["key"]>("percentage");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");

  const raw = (getHighScores?.() ?? []) as HS[];

  const rows = useMemo(() => {
    const list = raw
      .map((r, idx) => ({ ...r, _rowId: r.id ?? `${r.date}-${idx}` }))
      .filter(r => (difficulty === "all" ? true : r.difficulty === difficulty));

    list.sort((a, b) => {
      let v = 0;
      if (sortKey === "percentage") v = a.percentage - b.percentage;
      if (sortKey === "totalTime") v = a.totalTime - b.totalTime;
      if (sortKey === "date") v = new Date(a.date).getTime() - new Date(b.date).getTime();
      return sortDir === "asc" ? v : -v;
    });

    return list.map((r, i) => ({
      rank: i + 1,
      ...r,
    }));
  }, [raw, difficulty, sortKey, sortDir]);

  const flipDir = () => setSortDir(d => (d === "asc" ? "desc" : "asc"));
  const fmtTime = (ms: number) => {
    const s = Math.round(ms / 1000);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}m ${r}s` : `${r}s`;
    };
  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

  const exportCSV = () => {
    const header = ["Rank", "Score", "Total", "Percentage", "Difficulty", "Time(s)", "Date"];
    const data = rows.map(r => [
      r.rank,
      r.score,
      r.total,
      r.percentage,
      r.difficulty,
      Math.round(r.totalTime / 1000),
      new Date(r.date).toISOString(),
    ]);
    const csv = [header, ...data].map(line => line.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leaderboard.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    if (confirm("Clear all saved high scores? This cannot be undone.")) {
      clearHighScores?.();
      setDifficulty(d => (d === "all" ? "easy" : "all"));
      setDifficulty("all");
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="px-6 md:px-10 pb-16">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="rounded-[22px] border border-black/10 bg-[#efefe7] p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-black text-white">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold">Leaderboard</h1>
                <p className="text-black/60 text-sm">
                  Your best runs, sorted by performance.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={exportCSV}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 hover:bg-black/5"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
              <button
                onClick={handleClear}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 hover:bg-black/5"
              >
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            </div>
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {DIFF_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setDifficulty(tab)}
                  className={twMerge(
                    "px-3 py-1 rounded-full text-sm border transition",
                    tab === difficulty
                      ? "bg-black text-white border-black"
                      : "bg-white border-black/10 hover:bg-black/5 text-black/80"
                  )}
                >
                  {tab === "all" ? "All" : tab[0].toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-black/60">Sort by</span>
              <select
                value={sortKey}
                onChange={e => setSortKey(e.target.value as typeof sortKey)}
                className="text-sm rounded-xl border border-black/10 bg-white px-3 py-2"
              >
                {SORTS.map(s => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <button
                onClick={flipDir}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 hover:bg-black/5"
                aria-label="Toggle sort direction"
                title="Toggle sort direction"
              >
                {sortDir === "desc" ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white overflow-hidden">
            {rows.length === 0 ? (
              <div className="p-12 text-center">
                <Trophy className="w-10 h-10 mx-auto mb-3 opacity-40" />
                <p className="text-black/70">No scores yet. <Link to="/quiz" className="underline">Take your first quiz</Link> to see results here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-black/5 text-left">
                      <th className="px-4 py-3">Rank</th>
                      <th className="px-4 py-3">Score</th>
                      <th className="px-4 py-3">Percent</th>
                      <th className="px-4 py-3">Difficulty</th>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r._rowId} className="border-t border-black/10 hover:bg-black/5">
                        <td className="px-4 py-3 font-medium">{r.rank}</td>
                        <td className="px-4 py-3">{r.score}/{r.total}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="relative h-2 w-24 rounded-full bg-black/10 overflow-hidden">
                              <div
                                className="absolute left-0 top-0 h-full bg-black"
                                style={{ width: `${r.percentage}%` }}
                              />
                            </div>
                            <span>{r.percentage}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize">
                          <span className={badgeFor(r.difficulty)}>{r.difficulty}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="inline-flex items-center gap-1">
                            <Clock className="w-4 h-4 opacity-70" />
                            {fmtTime(r.totalTime)}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">{fmtDate(r.date)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function twMerge(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function badgeFor(diff: Difficulty) {
  const base = "px-2 py-1 rounded-full text-xs border";
  if (diff === "easy") return `${base} bg-green-100 text-green-700 border-green-200`;
  if (diff === "medium") return `${base} bg-indigo-100 text-indigo-700 border-indigo-200`;
  return `${base} bg-red-100 text-red-700 border-red-200`;
}
