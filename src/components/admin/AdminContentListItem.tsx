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

export function AdminContentListItem({
  title,
  meta,
  published,
  thumbnailUrl,
  editHref,
  deleteForm,
}: Props) {
  return (
    <li className="admin-content-list-item">
      <div className="admin-content-list-thumb" aria-hidden>
        {thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumbnailUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <svg className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M9 3h6l1 3h4a1 1 0 011 1v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a1 1 0 011-1h4l1-3z"
            />
          </svg>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium text-slate-900">{title}</p>
          <span className={published ? "admin-badge-active" : "admin-badge-draft"}>
            {published ? "Publié" : "Brouillon"}
          </span>
        </div>
        <p className="text-xs text-slate-500">{meta}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link href={editHref} className="admin-btn-secondary text-sm">
          Modifier
        </Link>
        {deleteForm}
      </div>
    </li>
  );
}
