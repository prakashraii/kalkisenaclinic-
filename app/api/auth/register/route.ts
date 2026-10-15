import {
  authSuccessResponse,
  isDuplicateKey,
  jsonError,
  logServerError,
  readJson,
  requireAuthConfig,
  zodError,
} from "@/lib/auth/http";
import { hashPassword } from "@/lib/auth/password";
import { connectDB } from "@/lib/mongodb";
import { registerSchema } from "@/lib/validators/auth";
import { toPublicUser, User } from "@/models/User";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const configError = requireAuthConfig();
  if (configError) return configError;

  const parsed = registerSchema.safeParse(await readJson(request));
  if (!parsed.success) return zodError(parsed.error);

  try {
    await connectDB();
    const passwordHash = await hashPassword(parsed.data.password);
    const user = await User.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: "user",
    });

    return authSuccessResponse(toPublicUser(user));
  } catch (error) {
    if (isDuplicateKey(error)) {
      return jsonError("An account with this email already exists.", 409);
    }
    logServerError("Register failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
