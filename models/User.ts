import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { userRoles, type PublicUser, type UserRole } from "@/lib/auth/types";

const roles = userRoles;

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: roles, required: true, default: "user" },
    resetTokenHash: { type: String, select: false },
    resetTokenExpires: { type: Date, select: false },
  },
  { timestamps: true },
);

type UserFields = InferSchemaType<typeof userSchema>;

export type { PublicUser, UserRole };

type UserModel = Model<UserFields>;

export const User =
  (mongoose.models.User as UserModel | undefined) ??
  mongoose.model<UserFields>("User", userSchema);

export function toPublicUser(user: {
  _id: { toString(): string };
  name: string;
  email: string;
  role: string;
}): PublicUser {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role === "admin" ? "admin" : "user",
  };
}
