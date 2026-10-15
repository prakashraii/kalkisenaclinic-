import { NextResponse } from "next/server";
import { clearAuthCookie } from "@/lib/auth/http";

export const runtime = "nodejs";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  clearAuthCookie(response);
  return response;
}
