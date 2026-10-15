"use client";

import { useState, type FormEvent } from "react";
import AppIcon from "@/components/Icon";
import AuthField, { AuthMessage, AuthSubmit, AuthTextLink } from "@/components/auth/AuthField";
import { postJson } from "@/components/auth/postJson";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const result = await postJson<{ error?: string }>("/api/auth/register", {
        name,
        email,
        password,
      });
      if (!result.ok) {
        setError(result.data?.error ?? "Could not create the account.");
        setPending(false);
        return;
      }
      window.location.assign("/account");
    } catch {
      setError("Could not create the account. Check your connection and try again.");
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={onSubmit} className="space-y-3">
      <AuthField
        label="Full name"
        name="name"
        autoComplete="name"
        placeholder="Your name"
        value={name}
        onChange={setName}
      />
      <AuthField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={setEmail}
      />
      <AuthField
        label="Password"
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
        <AppIcon icon="mdi:account-plus" width={18} height={18} aria-hidden />
        Create account
      </AuthSubmit>
      <p className="text-center text-sm text-black/60">
        Already registered? <AuthTextLink href="/login">Sign in</AuthTextLink>
      </p>
    </form>
  );
}
