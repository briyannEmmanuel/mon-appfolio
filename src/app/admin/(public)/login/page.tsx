import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { isAdminAuthenticated } from "@/lib/auth/admin-session";

export const metadata: Metadata = {
  title: "Connexion admin",
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-100 px-4 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Administration</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Accès réservé. Configurez <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">ADMIN_PASSWORD</code> et{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">ADMIN_SESSION_SECRET</code> dans{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">.env</code>. Le login par défaut est{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">admin</code> (modifiable via{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs dark:bg-zinc-800">ADMIN_LOGIN</code>).
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
        <Link href="/" className="mt-8 inline-block text-sm text-zinc-500 underline hover:text-zinc-800 dark:hover:text-zinc-200">
          ← Retour au site
        </Link>
      </div>
    </div>
  );
}
