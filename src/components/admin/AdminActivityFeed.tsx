import Link from "next/link";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { formatAdminRelative } from "@/lib/admin/format";
import type { AdminActivityItem } from "@/lib/db/queries/admin";

type Props = {
  items: AdminActivityItem[];
};

const kindMeta: Record<AdminActivityItem["kind"], { label: string; iconHref: string }> = {
  project: { label: "Projet", iconHref: "/admin/projets" },
  design: { label: "Design", iconHref: "/admin/designs" },
  message: { label: "Message", iconHref: "/admin/messages" },
};

export function AdminActivityFeed({ items }: Props) {
  if (items.length === 0) {
    return <p className="p-5 text-sm text-slate-500">Aucune activité récente.</p>;
  }

  return (
    <ul className="divide-y divide-slate-100">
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
          <li key={`${item.kind}-${item.id}`}>
            <Link href={item.href} className="admin-activity-item">
              <span className="admin-activity-icon" aria-hidden>
                <AdminNavIcon href={meta.iconHref} className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-slate-900">{item.title}</span>
                <span className="mt-0.5 block text-xs text-slate-500">
                  {meta.label} · {status} · {formatAdminRelative(item.date)}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
