"use client";

import { useState, type FormEvent } from "react";
import AppIcon from "@/components/Icon";
import AuthField, { AuthMessage, AuthSubmit, AuthTextLink } from "@/components/auth/AuthField";
import { postJson } from "@/components/auth/postJson";

type LoginFormProps = {
  nextPath: string;
};

export default function LoginForm({ nextPath }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      const result = await postJson<{ error?: string }>("/api/auth/login", { email, password });
      if (!result.ok) {
        setError(result.data?.error ?? "Could not sign in.");
        setPending(false);
        return;
      }
      window.location.assign(nextPath);
    } catch {
      setError("Could not sign in. Check your connection and try again.");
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
      <AuthField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="Your password"
        value={password}
        onChange={setPassword}
      />
      <div className="text-right text-sm">
        <AuthTextLink href="/forgot-password">Forgot password?</AuthTextLink>
      </div>
      <AuthMessage tone="error">{error}</AuthMessage>
      <AuthSubmit pending={pending}>
        <AppIcon icon="mdi:login" width={18} height={18} aria-hidden />
        Sign in
      </AuthSubmit>
      <p className="text-center text-sm text-black/60">
        New here? <AuthTextLink href="/register">Create an account</AuthTextLink>
      </p>
    </form>
  );
}
