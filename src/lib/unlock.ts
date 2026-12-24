import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const UNLOCK_COOKIE = "trex_unlock";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

const POST_URL_PATTERN =
  /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/trextxxy\/status\/\d+(\/(photo|video)\/\d+)?\/?$/i;

type UnlockPayload = {
  v: 1;
  iat: number;
};

function getSecret(): string {
  const fromEnv = process.env.UNLOCK_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 16) {
    return fromEnv;
  }
  return "trex-local-dev-unlock-hmac-key";
}

function sign(value: string): string {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function encodePayload(payload: UnlockPayload): string {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    return false;
  }
  return timingSafeEqual(left, right);
}

export function createUnlockToken(): string {
  const payload = encodePayload({ v: 1, iat: Date.now() });
  return `${payload}.${sign(payload)}`;
}

export function verifyUnlockToken(token: string | undefined | null): boolean {
  if (!token) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return false;
  }

  const [payload, signature] = parts;
  if (!payload || !signature) {
    return false;
  }

  if (!safeEqual(signature, sign(payload))) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as UnlockPayload;
    return parsed.v === 1 && typeof parsed.iat === "number";
  } catch {
    return false;
  }
}

export function stripQueryAndHash(raw: string): string {
  return raw.trim().split("#")[0]?.split("?")[0] ?? "";
}

export function isValidTrexPostUrl(raw: string): boolean {
  if (typeof raw !== "string" || raw.length > 300) {
    return false;
  }

  return POST_URL_PATTERN.test(stripQueryAndHash(raw));
}

export async function hasUnlockCookie(): Promise<boolean> {
  const store = await cookies();
  return verifyUnlockToken(store.get(UNLOCK_COOKIE)?.value);
}

export function shouldUseSecureCookie(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() === "https";
  }
  return new URL(request.url).protocol === "https:";
}

export async function setUnlockCookie(secure: boolean): Promise<void> {
  const store = await cookies();
  store.set(UNLOCK_COOKIE, createUnlockToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}
