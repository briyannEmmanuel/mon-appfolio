import type { Metadata } from "next";
import { updateStaticPage } from "@/app/admin/(protected)/actions/static-pages";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listStaticPagesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Pages légales (admin)",
};

const field =
  "admin-input font-mono text-sm";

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
      <AdminPageHeader
        title="Pages légales"
        description="Texte affiché sur le site public. Séparez les paragraphes par une ligne vide. Versions français et anglais."
      />

      <div className="mt-6 space-y-8">
        {slugs.map((slug) => {
          const row = bySlug[slug];
          return (
            <form key={slug} action={updateStaticPage} className="max-w-4xl space-y-4 admin-card p-6">
              <input type="hidden" name="slug" value={slug} />
              <h2 className="text-lg font-semibold text-slate-900">{LABELS[slug] ?? slug}</h2>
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
              <button type="submit" className="admin-btn-primary">
                Enregistrer « {LABELS[slug] ?? slug} »
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}
