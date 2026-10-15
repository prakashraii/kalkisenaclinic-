import {
  forgotPasswordMessage,
  jsonError,
  logServerError,
  readJson,
  requireAuthConfig,
  zodError,
} from "@/lib/auth/http";
import { createResetToken, resetTokenExpiry } from "@/lib/auth/reset-token";
import { appBaseUrl, isMailConfigured, sendPasswordResetEmail } from "@/lib/mailer";
import { connectDB } from "@/lib/mongodb";
import { forgotPasswordSchema } from "@/lib/validators/auth";
import { User } from "@/models/User";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const configError = requireAuthConfig();
  if (configError) return configError;

  if (!isMailConfigured()) {
    return jsonError("Email is not configured yet.", 503);
  }

  const parsed = forgotPasswordSchema.safeParse(await readJson(request));
  if (!parsed.success) return zodError(parsed.error);

  try {
    await connectDB();
    const user = await User.findOne({ email: parsed.data.email }).select("_id");

    if (!user) return forgotPasswordMessage();

    const { token, hash } = createResetToken();
    await User.updateOne(
      { _id: user._id },
      { $set: { resetTokenHash: hash, resetTokenExpires: resetTokenExpiry() } },
    );

    const resetUrl = `${appBaseUrl()}/reset-password?token=${token}`;
    await sendPasswordResetEmail(parsed.data.email, resetUrl);
    return forgotPasswordMessage();
  } catch (error) {
    logServerError("Forgot password failed", error);
    return jsonError("Could not send the reset email. Try again later.", 500);
  }
}
