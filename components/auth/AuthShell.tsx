import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f2f2f2] px-4 py-8">
      <div className="w-full max-w-[400px]">
        <Link href="/" aria-label="Kalkisena Clinic home" className="mb-5 flex items-center gap-3">
          <Image
            src="/images/logo-72e77c.png"
            alt=""
            width={44}
            height={46}
            className="h-11 w-auto object-contain"
            priority
          />
          <span className="text-sm font-medium text-[#00176A]">Kalkisena Clinic</span>
        </Link>
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <h1 className="font-heading text-[1.75rem] leading-tight text-[#00176A]">{title}</h1>
          <p className="mt-1 text-sm text-black/60">{description}</p>
          <div className="mt-5">{children}</div>
        </section>
      </div>
    </main>
  );
}
