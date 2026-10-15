import { jsonError, logServerError } from "@/lib/auth/http";
import { getCurrentUser } from "@/lib/auth/session";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return jsonError("Unauthorized", 401);
    return Response.json({ user });
  } catch (error) {
    logServerError("Session lookup failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
