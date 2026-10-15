import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import AuthShell from "@/components/auth/AuthShell";
import { safeNextPath } from "@/lib/auth/paths";

export const metadata: Metadata = {
  title: "Sign in | Kalkisena Clinic",
  description: "Sign in to your Kalkisena Clinic account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <AuthShell title="Sign in" description="Use your email and password to continue.">
      <LoginForm nextPath={safeNextPath(next)} />
    </AuthShell>
  );
}
