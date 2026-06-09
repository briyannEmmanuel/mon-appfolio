import Link from "next/link";
import { updateStaticPage } from "@/app/admin/(protected)/actions/static-pages";
import { getLegalPageMeta, type LegalPageSlug } from "@/lib/admin/legal-pages";
import { adminInputMonoClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Row = {
  bodyFr: string;
  bodyEn: string;
} | null;

type Props = {
  slug: LegalPageSlug;
  row: Row;
};

function LocaleStatus({ filled, label }: { filled: boolean; label: string }) {
  return (
    <span className={`admin-legal-locale-status${filled ? " admin-legal-locale-status--filled" : ""}`}>
      {label}
      {filled ? " · rempli" : " · vide"}
    </span>
  );
}

export function AdminLegalPageForm({ slug, row }: Props) {
  const meta = getLegalPageMeta(slug);
  const bodyFr = row?.bodyFr ?? "";
  const bodyEn = row?.bodyEn ?? "";
  const frFilled = bodyFr.trim().length > 0;
  const enFilled = bodyEn.trim().length > 0;

  return (
    <form action={updateStaticPage} className="admin-legal-form">
      <input type="hidden" name="slug" value={slug} />

      <div className="admin-legal-form-header">
        <div>
          <h2 className="admin-legal-form-title">{meta.label}</h2>
          <p className="admin-legal-form-desc">{meta.description}</p>
          <div className="admin-legal-form-status">
            <LocaleStatus filled={frFilled} label="FR" />
            <LocaleStatus filled={enFilled} label="EN" />
          </div>
        </div>
        <Link href={meta.publicPath} target="_blank" rel="noopener noreferrer" className="admin-legal-form-preview">
          Voir sur le site ↗
        </Link>
      </div>

      <p className="admin-legal-form-hint">
        Séparez les paragraphes par une ligne vide — comme sur la page publique.
      </p>

      <div className="admin-legal-editor-grid">
        <div className="admin-legal-editor-col">
          <label htmlFor={`${slug}-fr`} className={adminLabelClass}>
            Français
          </label>
          <textarea
            id={`${slug}-fr`}
            name="bodyFr"
            rows={16}
            className={`${adminInputMonoClass} admin-legal-textarea`}
            defaultValue={bodyFr}
            placeholder={"Premier paragraphe\n\nDeuxième paragraphe"}
          />
        </div>
        <div className="admin-legal-editor-col">
          <label htmlFor={`${slug}-en`} className={adminLabelClass}>
            English
          </label>
          <textarea
            id={`${slug}-en`}
            name="bodyEn"
            rows={16}
            className={`${adminInputMonoClass} admin-legal-textarea`}
            defaultValue={bodyEn}
            placeholder={"First paragraph\n\nSecond paragraph"}
          />
        </div>
      </div>

      <div className="admin-legal-form-footer">
        <button type="submit" className="admin-btn-primary">
          Enregistrer
        </button>
      </div>
    </form>
  );
}
