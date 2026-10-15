import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account | Kalkisena Clinic",
  description: "Create a Kalkisena Clinic account.",
};

export default function RegisterPage() {
  return (
    <AuthShell title="Create account" description="Register with your name, email, and a password.">
      <RegisterForm />
    </AuthShell>
  );
}
