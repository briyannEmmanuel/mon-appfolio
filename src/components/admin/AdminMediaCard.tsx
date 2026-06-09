"use client";

import Link from "next/link";
import { AdminCopyLinkButton } from "@/components/admin/AdminCopyLinkButton";

type Props = {
  url: string;
  sizeLabel: string;
  isImage: boolean;
  deleteForm: React.ReactNode;
};

function OpenIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg className="admin-media-card-file-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}

export function AdminMediaCard({ url, sizeLabel, isImage, deleteForm }: Props) {
  return (
    <article
      className={`admin-media-card ${isImage ? "admin-media-card--image" : "admin-media-card--file"}`}
    >
      <div className="admin-media-card-thumb">
        {isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="admin-media-card-img" />
        ) : (
          <FileIcon />
        )}
        <span className="admin-media-card-size">{sizeLabel}</span>
        <div className="admin-media-card-overlay">
          {isImage ? <AdminCopyLinkButton url={url} className="admin-media-card-action" /> : null}
          <Link
            href={url}
            target="_blank"
            rel="noreferrer"
            className="admin-media-card-action"
            aria-label="Ouvrir dans un nouvel onglet"
          >
            <OpenIcon />
          </Link>
          {deleteForm}
        </div>
      </div>
    </article>
  );
}
