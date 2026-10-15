import mongoose from "mongoose";
import { hashPassword } from "../lib/auth/password";
import { connectDB } from "../lib/mongodb";
import { User } from "../models/User";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Clinic Admin";

  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local");
  }

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters");
  }

  await connectDB();
  const passwordHash = await hashPassword(password);

  await User.findOneAndUpdate(
    { email },
    {
      $set: {
        name,
        email,
        passwordHash,
        role: "admin",
      },
      $unset: {
        resetTokenHash: "",
        resetTokenExpires: "",
      },
    },
    { upsert: true, setDefaultsOnInsert: true },
  );

  console.log(`Admin account ready for ${email}`);
}

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Seed failed";
    console.error(message.replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "mongodb://***"));
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
