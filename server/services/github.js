// Fetches the public GitHub contribution calendar (no auth needed) and parses
// the per-day intensity levels. Cached in memory for an hour so neither the
// visitor nor Vercel's function instances hammer GitHub.
const USER = process.env.GITHUB_USERNAME || 'codewithabhii1210';
const CACHE_MS = 60 * 60 * 1000;
let cache = null;

export async function getContributions() {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.data;
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { 'user-agent': 'portfolio-site', accept: 'text/html' },
  });
  if (!res.ok) throw Object.assign(new Error(`GitHub responded ${res.status}`), { status: 502 });
  const html = await res.text();
  const days = [];
  const tdRe = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g;
  let m;
  while ((m = tdRe.exec(html))) {
    const tag = m[0];
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag);
    const level = /data-level="(\d)"/.exec(tag);
    if (date) days.push({ date: date[1], level: level ? Number(level[1]) : 0 });
  }
  if (!days.length) throw Object.assign(new Error('Could not parse the GitHub calendar'), { status: 502 });
  days.sort((a, b) => a.date.localeCompare(b.date));
  const totalM = /(\d+)\s+contributions\s+in\s+the\s+last\s+year/.exec(html);
  const data = { user: USER, days, total: totalM ? Number(totalM[1]) : null, fetchedAt: new Date().toISOString() };
  cache = { at: Date.now(), data };
  return data;
}
