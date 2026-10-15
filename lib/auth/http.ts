import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { AUTH_COOKIE, AUTH_COOKIE_MAX_AGE } from "@/lib/auth/constants";
import { signAuthToken } from "@/lib/auth/token";
import type { PublicUser } from "@/lib/auth/types";

const FORGOT_PASSWORD_MESSAGE =
  "If an account exists for that email, we sent a reset link.";

export function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export function zodError(error: ZodError) {
  return jsonError(error.issues[0]?.message ?? "Check the form and try again.", 400);
}

export async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function requireAuthConfig() {
  const secret = process.env.JWT_SECRET;
  if (!process.env.MONGODB_URI || !secret || secret.length < 32) {
    return jsonError("The server is not configured yet.", 503);
  }
  return null;
}

export function forgotPasswordMessage() {
  return NextResponse.json({ message: FORGOT_PASSWORD_MESSAGE });
}

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set(AUTH_COOKIE, token, cookieOptions(AUTH_COOKIE_MAX_AGE));
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.set(AUTH_COOKIE, "", cookieOptions(0));
}

export async function authSuccessResponse(user: PublicUser) {
  const token = await signAuthToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });
  const response = NextResponse.json({ user });
  setAuthCookie(response, token);
  return response;
}

export function logServerError(scope: string, error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.error(scope, message.replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "mongodb://***"));
}

export function isDuplicateKey(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: number }).code === 11000
  );
}
