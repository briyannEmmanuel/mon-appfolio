import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  meta: string;
  published: boolean;
  thumbnailUrl?: string | null;
  editHref: string;
  deleteForm: ReactNode;
};

function PlaceholderIcon() {
  return (
    <svg className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M9 3h6l1 3h4a1 1 0 011 1v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a1 1 0 011-1h4l1-3z"
      />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  );
}

export function AdminGalleryCard({
  title,
  meta,
  published,
  thumbnailUrl,
  editHref,
  deleteForm,
}: Props) {
  return (
    <article className="admin-gallery-card">
      <Link href={editHref} className="admin-gallery-thumb-link">
        <div className="admin-gallery-thumb">
          {thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumbnailUrl} alt="" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <PlaceholderIcon />
            </div>
          )}
        </div>
      </Link>
      <div className="admin-gallery-body">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <Link href={editHref} className="admin-gallery-title">
              {title}
            </Link>
            <p className="admin-gallery-meta">{meta}</p>
          </div>
          <span className={published ? "admin-badge-active shrink-0" : "admin-badge-draft shrink-0"}>
            {published ? "Publié" : "Brouillon"}
          </span>
        </div>
        <div className="admin-gallery-actions">
          <Link href={editHref} className="admin-list-action" aria-label="Modifier">
            <EditIcon />
          </Link>
          {deleteForm}
        </div>
      </div>
    </article>
  );
}
