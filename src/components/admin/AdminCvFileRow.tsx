import type { ReactNode } from "react";

type Props = {
  fileName: string;
  version: string | null;
  updatedAt: Date;
  isActive: boolean;
  actions: ReactNode;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function FileIcon() {
  return (
    <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}

export function AdminCvFileRow({ fileName, version, updatedAt, isActive, actions }: Props) {
  return (
    <li className="admin-content-list-item">
      <div className="admin-cv-file-row-main">
        <div className="admin-content-list-thumb">
          <FileIcon />
        </div>
        <div className="admin-content-list-body">
          <div className="admin-content-list-head">
            <p className="admin-content-list-title">{fileName}</p>
            {isActive ? <span className="admin-badge-active">Actif</span> : null}
          </div>
          <p className="admin-content-list-meta">
            {version ? `${version} · ` : ""}
            {formatDate(updatedAt)}
          </p>
        </div>
      </div>
      <div className="admin-content-list-actions">{actions}</div>
    </li>
  );
}
