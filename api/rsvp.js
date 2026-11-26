import { randomUUID } from "node:crypto";
import { ensureSchema, getSql } from "../lib/db.js";

const invisible = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
function clean(value, max) {
  return String(value ?? "").normalize("NFC").replace(invisible, "")
    .replace(/[\u0000-\u001f\u007f]/g, " ").trim().replace(/\s+/g, " ")
    .slice(0, max);
}
function reply(res, status, data) {
  res.status(status).setHeader("Cache-Control", "no-store").json(data);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { ok: false, error: "method" });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    if (body.hp_x7) return reply(res, 200, { ok: true, name: "Guest", people: 0, note: "" });

    const name = clean(body.name, 60);
    const note = clean(body.note, 140);
    const coming = body.coming === true || body.coming === "true" || body.coming === "y";
    const count = coming ? Math.max(1, Math.min(20, Number.parseInt(body.count, 10) || 1)) : 0;
    const language = body.lang === "ar" ? "ar" : "en";
    const id = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(body.id || ""))
      ? String(body.id) : randomUUID();
    if (!name) return reply(res, 400, { ok: false, error: "name" });
    if (body.coming !== true && body.coming !== false && body.coming !== "true" && body.coming !== "false" && body.coming !== "y" && body.coming !== "n") {
      return reply(res, 400, { ok: false, error: "choice" });
    }
    if (Date.now() >= new Date("2026-12-28T19:00:00+02:00").getTime()) {
      return reply(res, 409, { ok: false, error: "closed" });
    }

    const sql = getSql();
    await ensureSchema(sql);
    const rows = await sql`INSERT INTO wedding_rsvps
      (id, name, attending, guest_count, note, language, updated_at)
      VALUES (${id}::uuid, ${name}, ${coming}, ${count}, ${note}, ${language}, NOW())
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        attending = EXCLUDED.attending,
        guest_count = EXCLUDED.guest_count,
        note = EXCLUDED.note,
        language = EXCLUDED.language,
        updated_at = NOW()
      RETURNING name, attending, guest_count, note`;
    const row = rows[0];
    return reply(res, 200, { ok: true, name: row.name, people: row.guest_count, note: row.note });
  } catch (error) {
    console.error("RSVP save failed", error);
    return reply(res, 500, { ok: false, error: "save" });
  }
}
