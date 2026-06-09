import Link from "next/link";
import { formatAdminRelative } from "@/lib/admin/format";
import type { AdminActivityItem } from "@/lib/db/queries/admin";

type Props = {
  items: AdminActivityItem[];
};

const kindMeta: Record<AdminActivityItem["kind"], { label: string; dotClass: string }> = {
  project: { label: "Projet", dotClass: "" },
  design: { label: "Design", dotClass: "admin-timeline-dot--design" },
  message: { label: "Message", dotClass: "admin-timeline-dot--message" },
};

export function AdminActivityFeed({ items }: Props) {
  if (items.length === 0) {
    return <p className="p-6 text-sm text-slate-500">Aucune activité récente.</p>;
  }

  return (
    <ul>
      {items.map((item) => {
        const meta = kindMeta[item.kind];
        const status =
          item.kind === "message"
            ? item.read
              ? "Lu"
              : "Non lu"
            : item.published
              ? "Publié"
              : "Brouillon";

        return (
          <li key={`${item.kind}-${item.id}`} className="border-b border-slate-100 last:border-0">
            <Link href={item.href} className="admin-timeline-item">
              <span className={`admin-timeline-dot ${meta.dotClass}`} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-slate-900">{item.title}</span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {meta.label} · {status} · {formatAdminRelative(item.date)}
                </span>
              </span>
              <span className="text-slate-300" aria-hidden>
                →
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
