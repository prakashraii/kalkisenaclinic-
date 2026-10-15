"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import AppIcon from "@/components/Icon";
import { buttonVariants } from "@/components/ui/button";
import {
  donateNavHref,
  heroNavHref,
  primaryNavItems,
} from "@/data/navigation";
import { cn } from "@/lib/utils";

export type NavbarProps = {
  variant?: "light" | "dark";
  logoHref?: string;
};

function ProfileIconLink({
  isDark,
  className,
  onClick,
}: {
  isDark: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href="/account"
      aria-label="Your profile"
      onClick={onClick}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full transition lg:size-[51px]",
        isDark
          ? "text-white hover:bg-white/10"
          : "text-[#002CCC] hover:bg-[#002CCC]/10",
        className,
      )}
    >
      <AppIcon icon="mdi:account-circle" width={28} height={28} aria-hidden />
    </a>
  );
}

export default function Navbar({
  variant = "light",
  logoHref = heroNavHref,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const isDark = variant === "dark";

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { user?: { name: string } } | null) => {
        if (!active || !data?.user) return;
        setSignedIn(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkClassName = cn(
    "block rounded-lg px-3 py-2.5 text-base font-normal transition xl:px-4",
    isDark
      ? "text-white hover:bg-white/10 hover:text-white"
      : "text-black hover:bg-black/[0.04] hover:text-[#002CCC]",
  );

  const mobileLinkClassName = cn(
    "block w-full rounded-lg px-4 py-3.5 text-base font-normal transition",
    isDark
      ? "text-white hover:bg-white/10"
      : "text-black hover:bg-black/[0.04] hover:text-[#002CCC]",
  );

  const logo = (size: "mobile" | "desktop") => (
    <Image
      src="/images/logo-72e77c.png"
      alt="Kalkisena Clinic"
      width={66}
      height={69}
      className={cn(
        "shrink-0 object-contain",
        size === "mobile" ? "h-11 w-11" : "h-[69px] w-[66px]",
      )}
      priority
    />
  );

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <nav
        className={cn(
          "relative z-30 flex w-full max-w-full items-center justify-between gap-3 overflow-hidden rounded-2xl backdrop-blur-[35px]",
          "px-3 py-2.5 sm:px-4",
          "lg:gap-8 lg:px-5 lg:py-2.5 xl:gap-[72px]",
          isDark ? "bg-white/10" : "bg-white",
        )}
      >
        <a
          href={logoHref}
          aria-label="Kalkisena Clinic home"
          className="relative z-10 shrink-0"
        >
          <span className="lg:hidden">{logo("mobile")}</span>
          <span className="hidden lg:block">{logo("desktop")}</span>
        </a>

        <ul className="hidden min-w-0 flex-1 items-center justify-center lg:flex lg:gap-0.5 xl:gap-[3px]">
          {primaryNavItems.map((item) => (
            <li key={item.id} className="shrink-0">
              <a href={item.href} className={linkClassName}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {signedIn ? (
            <ProfileIconLink isDark={isDark} />
          ) : (
            <a
              href="/login"
              className={buttonVariants({
                variant: isDark ? "ghost" : "secondary",
                className: cn(
                  "hidden h-[51px] px-5 text-base font-medium lg:inline-flex xl:px-6",
                  isDark && "text-white hover:bg-white/10 hover:text-white",
                ),
              })}
            >
              Login
            </a>
          )}
          <a
            href={donateNavHref}
            className={buttonVariants({
              variant: "outline",
              className: cn(
                "hidden h-[51px] px-5 text-base font-medium lg:inline-flex xl:px-6",
                isDark
                  ? "border-white text-white hover:bg-white/10 hover:text-white"
                  : "border-black",
              ),
            })}
          >
            Donate Now
          </a>

          {/* Mobile / tablet: compact donate + menu */}
          <a
            href={donateNavHref}
            className={buttonVariants({
              variant: "default",
              className: cn(
                "inline-flex h-10 items-center px-3 text-sm font-medium lg:hidden",
                "bg-[#002CCC] text-white hover:bg-[#0024b3]",
              ),
            })}
          >
            Donate
          </a>
          <button
            type="button"
            id="openMenu"
            className={cn(
              "flex size-10 items-center justify-center rounded-lg transition lg:hidden",
              isDark
                ? "text-white hover:bg-white/10"
                : "text-black hover:bg-black/[0.04]",
            )}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(true)}
          >
            <AppIcon icon="mdi:menu" width={24} height={24} aria-hidden />
          </button>
        </div>
      </nav>

      <aside
        id="menu"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-full max-w-[320px] flex-col rounded-r-2xl shadow-xl transition-transform duration-300 ease-out lg:hidden",
          "backdrop-blur-[35px]",
          isDark ? "bg-[#00176A]/98" : "bg-white",
          menuOpen ? "translate-x-0" : "pointer-events-none -translate-x-full",
        )}
        aria-hidden={!menuOpen}
      >
        <div
          className={cn(
            "flex items-center justify-between border-b px-4 py-3",
            isDark ? "border-white/10" : "border-black/10",
          )}
        >
          <a
            href={logoHref}
            aria-label="Kalkisena Clinic home"
            onClick={() => setMenuOpen(false)}
          >
            {logo("mobile")}
          </a>
          <button
            type="button"
            id="closeMenu"
            className={cn(
              "flex size-10 items-center justify-center rounded-lg transition",
              isDark
                ? "text-white hover:bg-white/10"
                : "text-black hover:bg-black/[0.04]",
            )}
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <AppIcon icon="mdi:close" width={24} height={24} aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4">
          <ul className="flex flex-col gap-1">
            {primaryNavItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={mobileLinkClassName}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={cn(
            "flex flex-col gap-3 border-t p-4",
            isDark ? "border-white/10" : "border-black/10",
          )}
        >
          {signedIn ? (
            <ProfileIconLink
              isDark={isDark}
              className="self-start"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <a
              href="/login"
              className={buttonVariants({
                variant: isDark ? "ghost" : "secondary",
                className: cn(
                  "h-[51px] w-full text-base font-medium",
                  isDark && "text-white hover:bg-white/10 hover:text-white",
                ),
              })}
              onClick={() => setMenuOpen(false)}
            >
              Login
            </a>
          )}
          <a
            href={donateNavHref}
            className={buttonVariants({
              variant: "outline",
              className: cn(
                "h-[51px] w-full text-base font-medium",
                isDark
                  ? "border-white text-white hover:bg-white/10 hover:text-white"
                  : "border-black",
              ),
            })}
            onClick={() => setMenuOpen(false)}
          >
            Donate Now
          </a>
        </div>
      </aside>
    </>
  );
}
