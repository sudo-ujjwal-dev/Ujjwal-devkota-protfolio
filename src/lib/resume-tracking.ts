import { trackResumeEvent } from "@/lib/resume-counter";

const ID_KEY = "ud_visitor_id";
const IGNORE_KEY = "ud_ignore_me";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function makeId(): string {
  const c = globalThis.crypto as Crypto & { randomUUID?: () => string };
  if (typeof c.randomUUID === "function") return c.randomUUID();
  const b = c.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** True when this browser is marked as "me", so my own visits are never counted. */
export function isIgnoredBrowser(): boolean {
  try {
    return localStorage.getItem(IGNORE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setIgnoredBrowser(ignore: boolean): void {
  try {
    if (ignore) localStorage.setItem(IGNORE_KEY, "1");
    else localStorage.removeItem(IGNORE_KEY);
  } catch {
    /* storage is blocked - nothing to do */
  }
}

// A random anonymous id kept in this browser. It is the only thing that is stored:
// no name, no email, no IP address. Returns null when this visit must not be counted.
function getVisitorId(): string | null {
  try {
    if (localStorage.getItem(IGNORE_KEY) === "1") return null;
    let id = localStorage.getItem(ID_KEY);
    if (!id || !UUID_RE.test(id)) {
      id = makeId();
      localStorage.setItem(ID_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

/** Tell the counter that someone opened the resume preview ("view") or pressed Download ("download"). */
export function trackResume(event: "view" | "download"): void {
  const visitorId = getVisitorId();
  if (!visitorId) return;
  // Fire and forget: the counter must never slow down or break the page.
  trackResumeEvent({ data: { visitorId, event } }).catch(() => {});
}