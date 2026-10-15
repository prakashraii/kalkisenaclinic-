import {
  authSuccessResponse,
  jsonError,
  logServerError,
  readJson,
  requireAuthConfig,
  zodError,
} from "@/lib/auth/http";
import { verifyPassword } from "@/lib/auth/password";
import { connectDB } from "@/lib/mongodb";
import { loginSchema } from "@/lib/validators/auth";
import { toPublicUser, User } from "@/models/User";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const configError = requireAuthConfig();
  if (configError) return configError;

  const parsed = loginSchema.safeParse(await readJson(request));
  if (!parsed.success) return zodError(parsed.error);

  try {
    await connectDB();
    const user = await User.findOne({ email: parsed.data.email }).select("+passwordHash");
    const passwordOk = await verifyPassword(parsed.data.password, user?.passwordHash);

    if (!user || !passwordOk) {
      return jsonError("Invalid email or password.", 401);
    }

    return authSuccessResponse(toPublicUser(user));
  } catch (error) {
    logServerError("Login failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
