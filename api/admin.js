import { timingSafeEqual } from "node:crypto";
import { ensureSchema, getSql } from "../lib/db.js";

function reply(res, status, data) {
  res.status(status).setHeader("Cache-Control", "no-store").json(data);
}
function authorized(req) {
  const expected = process.env.RSVP_ADMIN_PASSWORD || "";
  const supplied = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!expected || !supplied) return false;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return reply(res, 405, { ok: false, error: "method" });
  }
  if (!authorized(req)) return reply(res, 401, { ok: false, error: "unauthorized" });
  try {
    const sql = getSql();
    await ensureSchema(sql);
    const rows = await sql`SELECT id, name, attending, guest_count, note, language,
      created_at, updated_at FROM wedding_rsvps ORDER BY updated_at DESC LIMIT 500`;
    const attending = rows.filter((row) => row.attending);
    return reply(res, 200, {
      ok: true,
      replies: rows,
      summary: {
        total: rows.length,
        attending: attending.length,
        declined: rows.length - attending.length,
        guests: attending.reduce((sum, row) => sum + Number(row.guest_count || 0), 0),
        notes: rows.filter((row) => String(row.note || "").trim()).length,
      },
    });
  } catch (error) {
    console.error("Admin dashboard load failed", error);
    return reply(res, 500, { ok: false, error: "database" });
  }
}
