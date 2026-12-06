import { store, json } from "./_utils.mjs";

export default async (event) => {
  if (event.httpMethod !== "POST") return json({ valid: false, message: "Use POST" }, 405);
  try {
    const body = JSON.parse(event.body || "{}");
    const key = String(body.key || "").trim().toUpperCase();
    if (!/^NILU-[A-F0-9]{24}$/.test(key)) {
      return json({ valid: false, message: "Invalid key format" }, 400);
    }
    const raw = await store.get(`key:${key}`);
    if (!raw) return json({ valid: false, message: "Key not found" }, 404);
    const record = JSON.parse(raw);
    if (record.status !== "active") return json({ valid: false, message: "Key revoked" }, 403);
    if (Date.now() >= Date.parse(record.expiresAt)) {
      return json({ valid: false, message: "Key expired" }, 403);
    }
    return json({ valid: true, expiresAt: record.expiresAt, message: "Key is valid" });
  } catch {
    return json({ valid: false, message: "Server error" }, 500);
  }
};
