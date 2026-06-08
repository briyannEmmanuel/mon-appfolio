"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function LoginFormInner() {
  const params = useSearchParams();
  const configError = params.get("error") === "config";
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(configError ? "Serveur mal configuré (secret admin)." : null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
        credentials: "same-origin",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Connexion refusée.");
        setLoading(false);
        return;
      }
      const from = params.get("from");
      const target = from && from.startsWith("/admin") ? from : "/admin";
      setLoading(false);
      window.location.assign(target);
    } catch {
      setError("Erreur réseau.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
      <div>
        <label htmlFor="admin-login" className="block text-sm font-medium text-slate-700">
          Identifiant
        </label>
        <input
          id="admin-login"
          type="text"
          name="login"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          required
          autoComplete="username"
          className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2.5 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="block text-sm font-medium text-slate-700">
          Mot de passe
        </label>
        <input
          id="admin-password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          className="mt-1 w-full rounded-lg border border-sky-200 bg-white px-3 py-2.5 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-gradient-to-r from-sky-600 to-sky-500 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-700 hover:to-sky-600 disabled:opacity-60"
      >
        {loading ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}

export function LoginForm() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-500">Chargement…</p>}>
      <LoginFormInner />
    </Suspense>
  );
}
