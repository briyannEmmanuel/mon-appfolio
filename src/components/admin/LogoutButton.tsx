"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  /** En lg uniquement : bouton icône (sidebar repliée). Mobile garde le bouton pleine largeur. */
  collapseToIconOnDesktop?: boolean;
};

function iconSvg(loading: boolean) {
  if (loading) {
    return <span className="h-4 w-4 animate-pulse rounded-full bg-emerald-400" />;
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

export function LogoutButton({ collapseToIconOnDesktop }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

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

  const fullBtn = (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      className="w-full rounded-lg border border-zinc-300 px-3 py-2.5 text-left text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
    >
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
      className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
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
