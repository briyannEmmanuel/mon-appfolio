import type { Metadata } from "next";
import { updateStaticPage } from "@/app/admin/(protected)/actions/static-pages";
import { listStaticPagesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Pages légales (admin)",
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

const LABELS: Record<string, string> = {
  "mentions-legales": "Mentions légales",
  confidentialite: "Politique de confidentialité",
};

export default async function AdminLegalPagesPage() {
  const pages = await listStaticPagesAdmin();
  const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

  const slugs = ["mentions-legales", "confidentialite"] as const;

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Pages légales</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Texte affiché sur le site public. Séparez les paragraphes par une ligne vide. Versions français et anglais.
      </p>

      <div className="mt-10 space-y-12">
        {slugs.map((slug) => {
          const row = bySlug[slug];
          return (
            <form key={slug} action={updateStaticPage} className="max-w-4xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <input type="hidden" name="slug" value={slug} />
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{LABELS[slug] ?? slug}</h2>
              <div>
                <label htmlFor={`${slug}-fr`} className="block text-sm font-medium">
                  Contenu (français)
                </label>
                <textarea
                  id={`${slug}-fr`}
                  name="bodyFr"
                  rows={14}
                  className={field}
                  defaultValue={row?.bodyFr ?? ""}
                  placeholder={"Paragraphe 1\n\nParagraphe 2"}
                />
              </div>
              <div>
                <label htmlFor={`${slug}-en`} className="block text-sm font-medium">
                  Content (English)
                </label>
                <textarea
                  id={`${slug}-en`}
                  name="bodyEn"
                  rows={14}
                  className={field}
                  defaultValue={row?.bodyEn ?? ""}
                  placeholder={"Paragraph 1\n\nParagraph 2"}
                />
              </div>
              <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                Enregistrer « {LABELS[slug] ?? slug} »
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}
