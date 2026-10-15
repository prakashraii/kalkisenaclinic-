import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import LogoutButton from "@/components/auth/LogoutButton";
import type { PublicUser } from "@/lib/auth/types";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Account | Kalkisena Clinic",
  description: "Your Kalkisena Clinic account.",
};

export default async function AccountPage() {
  let user: PublicUser | null = null;

  try {
    user = await getCurrentUser();
  } catch {
    return (
      <AuthShell
        title="Account unavailable"
        description="We could not reach the database. Add your MongoDB URL and try again."
      >
        <Link href="/login" className="text-sm font-medium text-[#002CCC] hover:underline">
          Back to sign in
        </Link>
      </AuthShell>
    );
  }

  if (!user) redirect("/login");

  const rows = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Role", value: user.role === "admin" ? "Admin" : "Member" },
  ];

  return (
    <AuthShell title="Your account" description="You are signed in.">
      <dl className="divide-y divide-black/10 rounded-lg border border-black/10">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 px-3 py-2.5">
            <dt className="text-sm text-black/50">{row.label}</dt>
            <dd className="text-right text-sm font-medium text-black">{row.value}</dd>
          </div>
        ))}
      </dl>
      <LogoutButton />
    </AuthShell>
  );
}
