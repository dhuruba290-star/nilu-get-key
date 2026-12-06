import { store, json, isAdmin } from "./_utils.mjs";

export default async (event) => {
  if (!isAdmin(event)) return json({ success: false, message: "Unauthorized" }, 401);
  try {
    if (event.httpMethod === "GET") {
      const { blobs } = await store.list({ prefix: "key:" });
      const records = [];
      for (const item of blobs) {
        const raw = await store.get(item.key);
        if (raw) records.push(JSON.parse(raw));
      }
      records.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      return json({ success: true, keys: records });
    }
    if (event.httpMethod === "POST") {
      const { key, action } = JSON.parse(event.body || "{}");
      if (action !== "revoke" || typeof key !== "string") {
        return json({ success: false, message: "Invalid request" }, 400);
      }
      const raw = await store.get(`key:${key}`);
      if (!raw) return json({ success: false, message: "Key not found" }, 404);
      const record = JSON.parse(raw);
      record.status = "revoked";
      await store.set(`key:${key}`, JSON.stringify(record));
      return json({ success: true });
    }
    return json({ success: false, message: "Method not allowed" }, 405);
  } catch {
    return json({ success: false, message: "Admin operation failed" }, 500);
  }
};
