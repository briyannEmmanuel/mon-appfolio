import Link from "next/link";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";

type Props = {
  value: number | string;
  label: string;
  hint?: string;
  href: string;
  iconHref: string;
  tone?: "sky" | "cyan" | "emerald" | "amber";
};

const toneClass: Record<NonNullable<Props["tone"]>, string> = {
  sky: "admin-stat-card-icon--sky",
  cyan: "admin-stat-card-icon--cyan",
  emerald: "admin-stat-card-icon--emerald",
  amber: "admin-stat-card-icon--amber",
};

export function AdminStatCard({ value, label, hint, href, iconHref, tone = "sky" }: Props) {
  return (
    <Link href={href} className="admin-stat-card-enriched group">
      <span className={`admin-stat-card-icon ${toneClass[tone]}`} aria-hidden>
        <AdminNavIcon href={iconHref} className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="admin-stat-value">{value}</p>
        <p className="admin-stat-label">{label}</p>
        {hint ? <p className="admin-stat-hint">{hint}</p> : null}
      </div>
      <span className="admin-stat-card-arrow" aria-hidden>
        →
      </span>
    </Link>
  );
}
