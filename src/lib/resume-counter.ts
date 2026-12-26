/// <reference types="node" />
import { createServerFn } from "@tanstack/react-start";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NEPAL_OFFSET_MINUTES = 345; // Nepal is UTC+5:45, so "today" matches your own day

export type ResumeStatsData = {
  uniqueViewers: number; // different people (browsers) who opened the resume
  newToday: number; // new people today (Nepal time)
  newLast7Days: number;
  totalOpens: number; // all opens, including repeat visits
  peopleDownloaded: number;
  totalDownloads: number;
  lastViewed: string | null;
  perDay: { day: string; count: number }[]; // new people per day, last 14 days
};

// Makes the table the first time it is needed, so there is no setup command to run.
let tableReady: Promise<unknown> | null = null;

async function getDb() {
  const { env } = await import("cloudflare:workers");
  const db = env.DB;
  if (!db) throw new Error("The database is not connected (check wrangler.jsonc).");
  tableReady ??= db
    .prepare(
      "CREATE TABLE IF NOT EXISTS resume_visitors (visitor_id TEXT PRIMARY KEY, first_seen TEXT NOT NULL, last_seen TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0, downloads INTEGER NOT NULL DEFAULT 0)",
    )
    .run()
    .catch((err: unknown) => {
      tableReady = null;
      throw err;
    });
  await tableReady;
  return db;
}

// ---------------------------------------------------------------- count one event
type TrackInput = { visitorId: string; event: "view" | "download" };

function validateTrack(input: unknown): TrackInput {
  const d = (input ?? {}) as Record<string, unknown>;
  const visitorId = String(d.visitorId ?? "");
  const event = d.event;
  if (!UUID_RE.test(visitorId) || (event !== "view" && event !== "download")) {
    throw new Error("Bad request.");
  }
  return { visitorId, event };
}

export const trackResumeEvent = createServerFn({ method: "POST" })
  .validator(validateTrack)
  .handler(async ({ data }) => {
    const db = await getDb();
    const now = new Date().toISOString();
    const views = data.event === "view" ? 1 : 0;
    const downloads = data.event === "download" ? 1 : 0;
    await db
      .prepare(
        "INSERT INTO resume_visitors (visitor_id, first_seen, last_seen, views, downloads) VALUES (?1, ?2, ?2, ?3, ?4) ON CONFLICT(visitor_id) DO UPDATE SET last_seen = ?2, views = views + ?3, downloads = downloads + ?4",
      )
      .bind(data.visitorId, now, views, downloads)
      .run();
    return { ok: true };
  });

// ---------------------------------------------------------------- read the numbers (needs your secret key)
function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

type Row = Record<string, number | string | null>;

export const getResumeStats = createServerFn({ method: "POST" })
  .validator((input: unknown) => ({
    key: String(((input ?? {}) as Record<string, unknown>).key ?? "").slice(0, 200),
  }))
  .handler(async ({ data }): Promise<ResumeStatsData> => {
    const expected = process.env.STATS_KEY;
    if (!expected) throw new Error("STATS_KEY is not set on the Worker yet.");
    if (!safeEqual(data.key, expected)) throw new Error("Wrong key.");

    const db = await getDb();
    const nowMs = Date.now();
    const todayNepal = new Date(nowMs + NEPAL_OFFSET_MINUTES * 60_000).toISOString().slice(0, 10);
    const sevenDaysAgo = new Date(nowMs - 7 * 86_400_000).toISOString();
    const fourteenDaysAgo = new Date(nowMs - 14 * 86_400_000).toISOString();
    const shift = `'+${NEPAL_OFFSET_MINUTES} minutes'`;

    const [totals, today, week, perDay] = await db.batch([
      db.prepare(
        "SELECT COUNT(*) AS unique_viewers, COALESCE(SUM(views), 0) AS total_opens, COALESCE(SUM(CASE WHEN downloads > 0 THEN 1 ELSE 0 END), 0) AS people_downloaded, COALESCE(SUM(downloads), 0) AS total_downloads, MAX(last_seen) AS last_viewed FROM resume_visitors",
      ),
      db.prepare(`SELECT COUNT(*) AS n FROM resume_visitors WHERE date(first_seen, ${shift}) = ?1`).bind(todayNepal),
      db.prepare("SELECT COUNT(*) AS n FROM resume_visitors WHERE first_seen >= ?1").bind(sevenDaysAgo),
      db
        .prepare(
          `SELECT date(first_seen, ${shift}) AS day, COUNT(*) AS n FROM resume_visitors WHERE first_seen >= ?1 GROUP BY day ORDER BY day DESC`,
        )
        .bind(fourteenDaysAgo),
    ]);

    const t = (totals.results[0] ?? {}) as Row;
    return {
      uniqueViewers: Number(t.unique_viewers ?? 0),
      newToday: Number((today.results[0] as Row | undefined)?.n ?? 0),
      newLast7Days: Number((week.results[0] as Row | undefined)?.n ?? 0),
      totalOpens: Number(t.total_opens ?? 0),
      peopleDownloaded: Number(t.people_downloaded ?? 0),
      totalDownloads: Number(t.total_downloads ?? 0),
      lastViewed: (t.last_viewed as string | null) ?? null,
      perDay: (perDay.results as Row[]).map((r) => ({ day: String(r.day), count: Number(r.n) })),
    };
  });