import {
  authSuccessResponse,
  jsonError,
  logServerError,
  readJson,
  requireAuthConfig,
  zodError,
} from "@/lib/auth/http";
import { hashPassword } from "@/lib/auth/password";
import { hashResetToken } from "@/lib/auth/reset-token";
import { connectDB } from "@/lib/mongodb";
import { resetPasswordSchema } from "@/lib/validators/auth";
import { toPublicUser, User } from "@/models/User";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const configError = requireAuthConfig();
  if (configError) return configError;

  const parsed = resetPasswordSchema.safeParse(await readJson(request));
  if (!parsed.success) return zodError(parsed.error);

  try {
    await connectDB();
    const user = await User.findOne({
      resetTokenHash: hashResetToken(parsed.data.token),
      resetTokenExpires: { $gt: new Date() },
    });

    if (!user) {
      return jsonError("This reset link is invalid or has expired.", 400);
    }

    const passwordHash = await hashPassword(parsed.data.password);
    await User.updateOne(
      { _id: user._id },
      {
        $set: { passwordHash },
        $unset: { resetTokenHash: "", resetTokenExpires: "" },
      },
    );

    return authSuccessResponse(toPublicUser(user));
  } catch (error) {
    logServerError("Reset password failed", error);
    return jsonError("Something went wrong. Please try again.", 500);
  }
}
