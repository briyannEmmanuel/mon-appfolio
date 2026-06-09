"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type ToastType = "success" | "error" | "info";

function toastClass(type: ToastType) {
  if (type === "error") return "admin-toast admin-toast--error";
  if (type === "info") return "admin-toast admin-toast--info";
  return "admin-toast";
}

function toastIcon(type: ToastType) {
  if (type === "error") {
    return (
      <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      </svg>
    );
  }
  if (type === "info") {
    return (
      <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
      </svg>
    );
  }
  return (
    <svg className="mt-0.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function AdminToastInner() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [type, setType] = useState<ToastType>("success");

  useEffect(() => {
    const toast = params.get("toast");
    if (!toast) return;

    const toastType = params.get("toastType");
    setType(toastType === "error" || toastType === "info" ? toastType : "success");
    setMessage(toast);
    const hide = window.setTimeout(() => setMessage(null), 4000);

    const next = new URLSearchParams(params.toString());
    next.delete("toast");
    next.delete("toastType");
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname);

    return () => window.clearTimeout(hide);
  }, [params, pathname, router]);

  if (!message) return null;

  return (
    <div className={`${toastClass(type)} relative overflow-hidden`} role="status" aria-live="polite">
      {toastIcon(type)}
      <span>{message}</span>
      <span className="admin-toast-progress" aria-hidden />
    </div>
  );
}

export function AdminToast() {
  return (
    <Suspense fallback={null}>
      <AdminToastInner />
    </Suspense>
  );
}
