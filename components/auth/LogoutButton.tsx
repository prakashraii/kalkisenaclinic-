"use client";

import { useState } from "react";
import AppIcon from "@/components/Icon";

export default function LogoutButton() {
  const [pending, setPending] = useState(false);

  async function onLogout() {
    setPending(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      window.location.assign("/login");
    }
  }

  return (
    <button
      type="button"
      onClick={onLogout}
      disabled={pending}
      className="mt-5 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-black/15 text-sm font-medium text-black transition hover:bg-black/[0.04] disabled:opacity-60"
    >
      <AppIcon icon="mdi:logout" width={18} height={18} aria-hidden />
      {pending ? "Signing out" : "Log out"}
    </button>
  );
}
