import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getResumeStats } from "@/lib/resume-counter";
import type { ResumeStatsData } from "@/lib/resume-counter";
import { isIgnoredBrowser, setIgnoredBrowser } from "@/lib/resume-tracking";

export const Route = createFileRoute("/resume-stats")({
  head: () => ({
    meta: [{ title: "Resume stats" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: ResumeStatsPage,
});

const SESSION_KEY = "ud_stats_key";

function formatTime(iso: string | null): string {
  if (!iso) return "-";
  return new Date(iso).toLocaleString("en-GB", {
    timeZone: "Asia/Kathmandu",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function ResumeStatsPage() {
  const [key, setKey] = useState("");
  const [stats, setStats] = useState<ResumeStatsData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ignored, setIgnored] = useState(false);

  async function load(k: string) {
    setLoading(true);
    setError("");
    try {
      const data = await getResumeStats({ data: { key: k } });
      setStats(data);
      try {
        sessionStorage.setItem(SESSION_KEY, k);
      } catch {
        /* ignore */
      }
      // Opening this page means "this is me": my own visits stop being counted.
      setIgnoredBrowser(true);
      setIgnored(true);
    } catch (e) {
      setStats(null);
      setError(e instanceof Error && e.message ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setIgnored(isIgnoredBrowser());
    let saved = "";
    try {
      saved = sessionStorage.getItem(SESSION_KEY) ?? "";
    } catch {
      /* ignore */
    }
    if (saved) {
      setKey(saved);
      void load(saved);
    }
  }, []);

  function lock() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    setStats(null);
    setKey("");
  }

  const maxPerDay = stats ? Math.max(1, ...stats.perDay.map((d) => d.count)) : 1;

  return (
    <div className="dark min-h-dvh px-4 py-16 text-foreground">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          &larr; Back to portfolio
        </a>
        <h1 className="mt-6 text-3xl font-bold">
          <span className="gradient-text">Resume</span> views
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Private page. Only someone with your key can see these numbers.
        </p>

        {!stats && (
          <form
            className="glass mt-8 rounded-3xl p-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (key.trim()) void load(key.trim());
            }}
          >
            <label htmlFor="stats-key" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Your secret key
            </label>
            <input
              id="stats-key"
              type="password"
              autoComplete="off"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-[var(--brand-purple)] focus:bg-white/10"
            />
            <button
              type="submit"
              disabled={loading}
              className="mt-4 inline-flex items-center rounded-xl bg-[var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] disabled:opacity-70"
            >
              {loading ? "Checking..." : "Show numbers"}
            </button>
            {error && (
              <p role="alert" className="mt-4 text-sm text-red-400">
                {error}
              </p>
            )}
          </form>
        )}

        {stats && (
          <div className="mt-8 space-y-6">
            <div className="glass rounded-3xl p-8 text-center">
              <div className="gradient-text text-6xl font-bold">{stats.uniqueViewers}</div>
              <div className="mt-2 text-sm text-muted-foreground">
                different people have opened your resume
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <Stat label="New today" value={stats.newToday} />
              <Stat label="New in the last 7 days" value={stats.newLast7Days} />
              <Stat label="Total opens (with repeats)" value={stats.totalOpens} />
              <Stat label="People who downloaded" value={stats.peopleDownloaded} />
              <Stat label="Total downloads" value={stats.totalDownloads} />
              <Stat label="Last opened" value={formatTime(stats.lastViewed)} />
            </div>

            <div className="glass rounded-3xl p-6">
              <h2 className="text-sm font-semibold">New people per day (last 14 days)</h2>
              {stats.perDay.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">Nobody yet.</p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {stats.perDay.map((d) => (
                    <li key={d.day} className="flex items-center gap-3 text-sm">
                      <span className="w-24 shrink-0 text-muted-foreground">{d.day}</span>
                      <span
                        className="h-2 rounded-full bg-[var(--gradient-primary)]"
                        style={{ width: `${(d.count / maxPerDay) * 100}%`, minWidth: "0.5rem" }}
                      />
                      <span>{d.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => void load(key)}
                disabled={loading}
                className="glass rounded-xl px-4 py-2 font-medium transition-colors hover:bg-white/10"
              >
                {loading ? "Refreshing..." : "Refresh"}
              </button>
              <button
                type="button"
                onClick={lock}
                className="rounded-xl border border-white/10 px-4 py-2 font-medium transition-colors hover:border-white/25"
              >
                Lock
              </button>
            </div>

            <p className="text-xs text-muted-foreground">
              {ignored
                ? "This browser is not counted as a viewer, so your own visits do not add to the numbers. "
                : "This browser is counted like any visitor. "}
              <button
                type="button"
                className="underline"
                onClick={() => {
                  setIgnoredBrowser(!ignored);
                  setIgnored(!ignored);
                }}
              >
                {ignored ? "Count this browser again" : "Stop counting this browser"}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}