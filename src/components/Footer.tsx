import { FormEvent, useState } from "react";
import { Brain, Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

type FooterLink = { label: string; href: string };

interface FooterProps {
  brand?: { name: string; tagline?: string };
  nav?: FooterLink[];
  categories?: FooterLink[];
  docs?: FooterLink[];
  onSubscribe?: (email: string) => Promise<void> | void;
}

const defaultNav: FooterLink[] = [
  { label: "Categories", href: "/#categories" },
  { label: "Practice", href: "/#practice" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "About", href: "/#about" },
];

const defaultCategories: FooterLink[] = [
  { label: "DSA & Programming", href: "/#categories" },
  { label: "Web Tech", href: "/#categories" },
  { label: "Aptitude", href: "/#categories" },
  { label: "Data & Stats", href: "/#categories" },
];

const defaultDocs: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "mailto:hello@example.com" },
];

export default function Footer({
  brand = { name: "QuizMaster", tagline: "Practice smarter. Learn faster." },
  nav = defaultNav,
  categories = defaultCategories,
  docs = defaultDocs,
  onSubscribe,
}: FooterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err" | "loading">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      setStatus("loading");
      await onSubscribe?.(email);
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("err");
    } finally {
      if (!onSubscribe) setStatus("ok");
    }
  };

  return (
    <footer className="mt-16 px-6 md:px-10 pb-4">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[22px] border border-black/10 bg-white p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black">
                  <Brain className="h-6 w-6 text-white" />
                </span>
                <span className="text-xl font-semibold">{brand.name}</span>
              </Link>
              {brand.tagline && (
                <p className="text-black/60 mt-3 max-w-sm">{brand.tagline}</p>
              )}

              <div className="mt-4 flex items-center gap-2">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 hover:bg-black/5"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 hover:bg-black/5"
                  aria-label="Twitter / X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 hover:bg-black/5"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-black/10 hover:bg-black/5"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-semibold mb-3">Explore</h4>
                <ul className="space-y-2 text-sm">
                  {nav.map((n) => (
                    <li key={n.href}>
                      {n.href.startsWith("http") ? (
                        <a
                          href={n.href}
                          className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {n.label} <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          to={n.href}
                          className="hover:underline underline-offset-4"
                        >
                          {n.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-3">Categories</h4>
                <ul className="space-y-2 text-sm">
                  {categories.map((c) => (
                    <li key={c.href}>
                      <Link to={c.href} className="hover:underline underline-offset-4">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-semibold mb-3">Get updates</h4>
              <p className="text-sm text-black/60 mb-3">
                Tips, new question packs, and exclusive challenges—once a week.
              </p>
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/30"
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="whitespace-nowrap rounded-full bg-black text-white px-4 py-2 text-sm hover:opacity-90"
                  >
                    Subscribe
                  </button>
                </div>
                {status === "ok" && (
                  <p className="text-xs text-green-700">Thanks! You’re on the list.</p>
                )}
                {status === "err" && (
                  <p className="text-xs text-red-700">Something went wrong. Try again.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
