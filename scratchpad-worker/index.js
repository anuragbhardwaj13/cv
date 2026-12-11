import { DurableObject } from "cloudflare:workers";

// Notes are hidden until approved at /admin, so nothing a stranger draws goes
// straight onto the portfolio.
const ORIGINS = ["https://anuragb.dev", "http://localhost:3007"];
const MAX_BODY = 60_000;
const PER_HOUR = 5;
const MAX_PENDING = 500;

export class Book extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, message TEXT NOT NULL,
      drawing TEXT NOT NULL, created INTEGER NOT NULL, approved INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec("CREATE TABLE IF NOT EXISTS hits (who TEXT NOT NULL, at INTEGER NOT NULL)");
  }

  list(approved, limit) {
    return this.sql
      .exec(
        "SELECT id, name, message, drawing, created FROM notes WHERE approved = ? ORDER BY id DESC LIMIT ?",
        approved, limit,
      )
      .toArray()
      .map((n) => ({ ...n, drawing: JSON.parse(n.drawing) }));
  }

  add(who, note) {
    const now = Date.now();
    this.sql.exec("DELETE FROM hits WHERE at < ?", now - 3_600_000);
    const count = (q, ...a) => this.sql.exec(q, ...a).one().n;
    if (count("SELECT COUNT(*) n FROM hits WHERE who = ?", who) >= PER_HOUR) return 429;
    if (count("SELECT COUNT(*) n FROM notes WHERE approved = 0") >= MAX_PENDING) return 503;
    this.sql.exec("INSERT INTO hits VALUES (?, ?)", who, now);
    this.sql.exec(
      "INSERT INTO notes (name, message, drawing, created) VALUES (?, ?, ?, ?)",
      note.name, note.message, JSON.stringify(note.drawing), now,
    );
    return 201;
  }

  moderate(id, action) {
    if (action === "approve") this.sql.exec("UPDATE notes SET approved = 1 WHERE id = ?", id);
    else this.sql.exec("DELETE FROM notes WHERE id = ?", id);
  }
}

/** Returns a clean note, or null if the body isn't one. */
function parse(text) {
  let b;
  try {
    b = JSON.parse(text);
  } catch {
    return null;
  }
  if (!b || typeof b !== "object" || !Array.isArray(b.drawing)) return null;
  const str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const within = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
  const drawing = [];
  let total = 0;
  for (const s of b.drawing) {
    if (!s || !within(s.c, 2) || !Array.isArray(s.p) || s.p.length < 2 || s.p.length % 2) return null;
    total += s.p.length;
    if (total > 8000 || drawing.length >= 300) return null;
    if (!s.p.every((v, i) => within(v, i % 2 ? 560 : 1000))) return null;
    drawing.push({ c: s.c, p: s.p });
  }
  const note = { name: str(b.name, 40), message: str(b.message, 240), drawing };
  return note.message || drawing.length ? note : null;
}

async function sha(text) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
}

async function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const [a, b] = await Promise.all([
    sha(req.headers.get("Authorization") ?? ""),
    sha("Basic " + btoa("admin:" + env.ADMIN_PASSWORD)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

const esc = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function adminPage(pending, live) {
  const colors = ["#1a1814", "#c8421a", "#0b6e69"];
  const card = (n, isLive) => `<article><svg viewBox="0 0 1000 560" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${n.drawing
    .map((s) => `<polyline stroke="${colors[s.c]}" points="${(s.p.length === 2 ? [...s.p, ...s.p] : s.p).join(" ")}"/>`)
    .join("")}</svg><p>${esc(n.message)}</p><small>${esc(n.name || "Anonymous")}, ${new Date(n.created).toISOString().slice(0, 10)}</small>
<form method="post">${isLive ? "" : `<button formaction="/admin/${n.id}/approve">Approve</button> `}<button formaction="/admin/${n.id}/delete">Delete</button></form></article>`;
  const group = (title, list, isLive) =>
    `<h2>${title} (${list.length})</h2><main>${list.map((n) => card(n, isLive)).join("") || "Nothing here."}</main>`;
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Scratchpad notes</title>
<style>body{font:16px/1.4 system-ui;margin:2rem;background:#e9e4d8;color:#1a1814}main{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}article{background:#fbf8f1;padding:1rem;overflow-wrap:anywhere}button{font:inherit;padding:.4rem .8rem}</style>
${group("Waiting", pending, false)}${group("Live", live, true)}`;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const book = env.BOOK.get(env.BOOK.idFromName("book"));
    const origin = req.headers.get("Origin");

    if (url.pathname === "/notes") {
      const headers = { Vary: "Origin" };
      if (ORIGINS.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
      if (req.method === "OPTIONS") {
        headers["Access-Control-Allow-Headers"] = "Content-Type";
        headers["Access-Control-Max-Age"] = "86400";
        return new Response(null, { status: 204, headers });
      }
      if (req.method === "GET") return Response.json(await book.list(1, 24), { headers });
      if (req.method !== "POST") return new Response(null, { status: 405, headers });
      if (!ORIGINS.includes(origin)) return new Response(null, { status: 403, headers });
      if (!(Number(req.headers.get("Content-Length")) <= MAX_BODY)) return new Response(null, { status: 413, headers });
      const text = await req.text();
      const note = text.length <= MAX_BODY ? parse(text) : null;
      if (!note) return new Response(null, { status: 400, headers });
      const ip = req.headers.get("CF-Connecting-IP") ?? "local";
      const who = btoa(String.fromCharCode(...(await sha(ip))));
      return new Response(null, { status: await book.add(who, note), headers });
    }

    if (url.pathname.startsWith("/admin")) {
      if (!(await isAdmin(req, env)))
        return new Response("Sign in as admin.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="scratchpad"' } });
      const m = /^\/admin\/(\d+)\/(approve|delete)$/.exec(url.pathname);
      if (m && req.method === "POST") {
        if (origin !== url.origin) return new Response(null, { status: 403 });
        await book.moderate(Number(m[1]), m[2]);
        return Response.redirect(url.origin + "/admin", 303);
      }
      const [pending, live] = await Promise.all([book.list(0, 500), book.list(1, 500)]);
      return new Response(adminPage(pending, live), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};
