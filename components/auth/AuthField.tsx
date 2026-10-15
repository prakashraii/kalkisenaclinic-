import Link from "next/link";
import type { ReactNode } from "react";

const inputClassName =
  "mt-1.5 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm text-black outline-none placeholder:text-black/40 focus:border-[#002CCC] focus:ring-2 focus:ring-[#002CCC]/20";

type AuthFieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export default function AuthField({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  value,
  onChange,
}: AuthFieldProps) {
  return (
    <label className="block">
      <span className="text-sm text-black/80">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClassName}
      />
    </label>
  );
}

export function AuthSubmit({
  pending,
  children,
}: {
  pending: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-5 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#002CCC] text-sm font-medium text-white transition hover:bg-[#0024b3] disabled:opacity-60"
    >
      {pending ? "Please wait" : children}
    </button>
  );
}

export function AuthMessage({
  tone,
  children,
}: {
  tone: "error" | "success";
  children: ReactNode;
}) {
  if (!children) return null;
  const isError = tone === "error";
  return (
    <p
      role={isError ? "alert" : "status"}
      className={
        isError
          ? "rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          : "rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800"
      }
    >
      {children}
    </p>
  );
}

export function AuthTextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#002CCC] hover:underline">
      {children}
    </Link>
  );
}
