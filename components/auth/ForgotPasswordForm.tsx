"use client";

import { useState, type FormEvent } from "react";
import AppIcon from "@/components/Icon";
import AuthField, { AuthMessage, AuthSubmit, AuthTextLink } from "@/components/auth/AuthField";
import { postJson } from "@/components/auth/postJson";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    try {
      const result = await postJson<{ error?: string; message?: string }>(
        "/api/auth/forgot-password",
        { email },
      );
      if (!result.ok) {
        setError(result.data?.error ?? "Could not send the reset email.");
        setPending(false);
        return;
      }
      setMessage(result.data?.message ?? "If an account exists for that email, we sent a reset link.");
      setPending(false);
    } catch {
      setError("Could not send the reset email. Check your connection and try again.");
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={onSubmit} className="space-y-3">
      <AuthField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={setEmail}
      />
      <AuthMessage tone="error">{error}</AuthMessage>
      <AuthMessage tone="success">{message}</AuthMessage>
      <AuthSubmit pending={pending}>
        <AppIcon icon="mdi:email-fast-outline" width={18} height={18} aria-hidden />
        Send reset link
      </AuthSubmit>
      <p className="text-center text-sm text-black/60">
        <AuthTextLink href="/login">Back to sign in</AuthTextLink>
      </p>
    </form>
  );
}
