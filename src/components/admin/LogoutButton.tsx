"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  collapseToIconOnDesktop?: boolean;
  variant?: "light" | "dark";
};

function iconSvg(loading: boolean) {
  if (loading) {
    return <span className="h-4 w-4 animate-pulse rounded-full bg-slate-400" />;
  }
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
      />
    </svg>
  );
}

export function LogoutButton({ collapseToIconOnDesktop, variant = "light" }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isDark = variant === "dark";

  async function logout() {
    setLoading(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  const btnClass = isDark
    ? "admin-btn-ghost admin-btn-ghost--danger w-full justify-start disabled:opacity-50"
    : "admin-btn-secondary w-full justify-start disabled:opacity-50";

  const iconBtnClass = isDark
    ? "admin-btn-ghost admin-btn-ghost--danger mx-auto h-10 w-10 p-0 disabled:opacity-50"
    : "admin-btn-secondary mx-auto h-10 w-10 p-0 disabled:opacity-50";

  const fullBtn = (
    <button type="button" onClick={logout} disabled={loading} className={btnClass}>
      {loading ? "Déconnexion…" : "Déconnexion"}
    </button>
  );

  const iconBtn = (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      title="Déconnexion"
      aria-label="Déconnexion"
      className={iconBtnClass}
    >
      {iconSvg(loading)}
    </button>
  );

  if (collapseToIconOnDesktop) {
    return (
      <>
        <div className="lg:hidden">{fullBtn}</div>
        <div className="hidden lg:block">{iconBtn}</div>
      </>
    );
  }

  return fullBtn;
}
