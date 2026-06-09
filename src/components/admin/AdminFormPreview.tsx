import type { ReactNode } from "react";

type Props = {
  title: string;
  slug?: string;
  published?: boolean;
  thumbnailUrl?: string | null;
  extra?: ReactNode;
};

export function AdminFormPreview({ title, slug, published, thumbnailUrl, extra }: Props) {
  return (
    <div className="space-y-4">
      <p className="admin-form-preview-label">Aperçu</p>
      {thumbnailUrl ? (
        <div className="overflow-hidden rounded-lg border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumbnailUrl} alt="" className="aspect-video w-full object-cover" />
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-white/15 bg-white/5 text-xs text-slate-400">
          Aucune image
        </div>
      )}
      <div>
        <p className="text-sm font-semibold text-white">{title || "Sans titre"}</p>
        {slug ? <p className="mt-1 font-mono text-xs text-slate-400">/{slug}</p> : null}
      </div>
      {published !== undefined ? (
        <p className="text-xs">
          Statut :{" "}
          <span className={published ? "text-emerald-400" : "text-amber-300"}>
            {published ? "Publié" : "Brouillon"}
          </span>
        </p>
      ) : null}
      {extra}
    </div>
  );
}
