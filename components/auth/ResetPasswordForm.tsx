"use client";

import { useState, type FormEvent } from "react";
import AppIcon from "@/components/Icon";
import AuthField, { AuthMessage, AuthSubmit, AuthTextLink } from "@/components/auth/AuthField";
import { postJson } from "@/components/auth/postJson";

type ResetPasswordFormProps = {
  token: string;
};

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(
    token ? "" : "This reset link is invalid or has expired.",
  );
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const result = await postJson<{ error?: string }>("/api/auth/reset-password", {
        token,
        password,
      });
      if (!result.ok) {
        setError(result.data?.error ?? "Could not reset the password.");
        setPending(false);
        return;
      }
      window.location.assign("/account");
    } catch {
      setError("Could not reset the password. Check your connection and try again.");
      setPending(false);
    }
  }

  if (!token) {
    return (
      <div className="space-y-3">
        <AuthMessage tone="error">{error}</AuthMessage>
        <p className="text-sm text-black/60">
          <AuthTextLink href="/forgot-password">Request a new link</AuthTextLink>
        </p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} className="space-y-3">
      <AuthField
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        value={password}
        onChange={setPassword}
      />
      <AuthField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        placeholder="Repeat your password"
        value={confirmPassword}
        onChange={setConfirmPassword}
      />
      <AuthMessage tone="error">{error}</AuthMessage>
      <AuthSubmit pending={pending}>
        <AppIcon icon="mdi:lock-reset" width={18} height={18} aria-hidden />
        Save password
      </AuthSubmit>
    </form>
  );
}
