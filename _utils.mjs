import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

export const store = getStore("nilu-key-server");

export function json(data, statusCode = 200) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    },
    body: JSON.stringify(data)
  };
}

export function randomKey() {
  return "NILU-" + crypto.randomBytes(12).toString("hex").toUpperCase();
}

export function sign(value) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not configured");
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

export function makeSession() {
  const payload = Buffer.from(JSON.stringify({
    admin: true,
    exp: Date.now() + 8 * 60 * 60 * 1000
  })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function isAdmin(event) {
  try {
    const header = event.headers?.authorization || "";
    const token = header.replace(/^Bearer\s+/i, "");
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return false;
    const expected = sign(payload);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.admin === true && data.exp > Date.now();
  } catch {
    return false;
  }
}
