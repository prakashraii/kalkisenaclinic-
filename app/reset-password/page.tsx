import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset password | Kalkisena Clinic",
  description: "Choose a new password for your Kalkisena Clinic account.",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <AuthShell title="Reset password" description="Choose a new password for your account.">
      <ResetPasswordForm token={token ?? ""} />
    </AuthShell>
  );
}
