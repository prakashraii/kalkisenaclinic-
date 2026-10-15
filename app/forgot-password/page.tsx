import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot password | Kalkisena Clinic",
  description: "Request a link to reset your Kalkisena Clinic password.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password"
      description="We will email a reset link if an account matches."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
