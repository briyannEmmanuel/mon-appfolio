"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ContactFormInput } from "@/lib/validations/contact";

type Props = {
  className?: string;
  messages: Dictionary["contact"];
  /** Variante visuelle (maquette Figma : fond sombre). */
  variant?: "default" | "figmaDark";
  placeholders?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
};

export function ContactForm({ className, messages, variant = "default", placeholders }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage(null);
    const form = e.currentTarget;
    const data: ContactFormInput = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      hp_notes: (form.elements.namedItem("hp_notes") as HTMLInputElement)?.value ?? "",
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(json.error ?? messages.errorGeneric);
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(messages.errorNetwork);
    }
  }

  const fieldClass =
    variant === "figmaDark"
      ? "mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white shadow-none transition placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
      : "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/25 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-50";

  const labelClass =
    variant === "figmaDark" ? "block text-sm font-medium text-white" : "block text-sm font-medium text-slate-700 dark:text-slate-300";

  return (
    <form onSubmit={handleSubmit} className={className}>
      <input
        type="text"
        name="hp_notes"
        id="contact-hp-notes"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        data-lpignore="true"
        data-1p-ignore
        data-form-type="other"
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
        defaultValue=""
      />
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            {messages.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClass}
            placeholder={placeholders?.name}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {messages.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
            placeholder={placeholders?.email}
          />
        </div>
        <div>
          <label htmlFor="subject" className={labelClass}>
            {messages.subject}
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            className={fieldClass}
            placeholder={placeholders?.subject}
          />
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>
            {messages.message}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className={fieldClass}
            placeholder={placeholders?.message}
          />
        </div>
      </div>
      {errorMessage ? (
        <p
          className={`mt-4 text-sm ${variant === "figmaDark" ? "text-red-400" : "text-red-600 dark:text-red-400"}`}
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}
      {status === "success" ? (
        <p
          className={`mt-4 text-sm ${variant === "figmaDark" ? "text-sky-300" : "text-sky-600 dark:text-sky-400"}`}
          role="status"
        >
          {messages.success}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className={
          variant === "figmaDark"
            ? "mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:bg-sky-700 disabled:opacity-60 dark:bg-sky-500 dark:hover:bg-sky-600"
            : "mt-6 w-full rounded-lg bg-sky-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        }
      >
        {status === "loading" ? messages.sending : messages.send}
      </button>
    </form>
  );
}
