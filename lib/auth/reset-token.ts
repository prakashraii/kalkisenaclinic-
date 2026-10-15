import { createHash, randomBytes } from "crypto";
import { RESET_TOKEN_TTL_MS } from "@/lib/auth/constants";

export function createResetToken() {
  const token = randomBytes(32).toString("hex");
  return { token, hash: hashResetToken(token) };
}

export function hashResetToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function resetTokenExpiry() {
  return new Date(Date.now() + RESET_TOKEN_TTL_MS);
}
