import { cookies } from "next/headers";
import { AUTH_COOKIE } from "@/lib/auth/constants";
import { verifyAuthToken } from "@/lib/auth/token";
import { connectDB } from "@/lib/mongodb";
import { toPublicUser, User } from "@/models/User";

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;

  await connectDB();
  const user = await User.findById(session.sub).select("name email role");
  if (!user || (user.role !== "user" && user.role !== "admin")) return null;
  return toPublicUser(user);
}
