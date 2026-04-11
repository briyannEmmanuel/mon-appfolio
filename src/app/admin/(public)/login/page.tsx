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
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-100 px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900">Administration</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Accès réservé. Configurez <code className="rounded bg-zinc-100 px-1 text-xs">ADMIN_PASSWORD</code> et{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs">ADMIN_SESSION_SECRET</code> dans{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs">.env</code>. Le login par défaut est{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs">admin</code> (modifiable via{" "}
          <code className="rounded bg-zinc-100 px-1 text-xs">ADMIN_LOGIN</code>).
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
        <Link href="/" className="mt-8 inline-block text-sm text-zinc-500 underline hover:text-zinc-800">
          ← Retour au site
        </Link>
      </div>
    </div>
  );
}
