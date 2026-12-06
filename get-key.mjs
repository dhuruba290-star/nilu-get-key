import { store, json, randomKey } from "./_utils.mjs";

export default async () => {
  try {
    const key = randomKey();
    const now = Date.now();
    const record = {
      key,
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + 24 * 60 * 60 * 1000).toISOString(),
      status: "active"
    };
    await store.set(`key:${key}`, JSON.stringify(record));
    return json({ success: true, key, expiresAt: record.expiresAt });
  } catch {
    return json({ success: false, message: "Server setup error. Please try again later." }, 500);
  }
};
