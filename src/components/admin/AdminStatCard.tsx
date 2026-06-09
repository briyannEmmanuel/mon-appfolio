import Link from "next/link";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";

type Props = {
  value: number | string;
  label: string;
  hint?: string;
  href: string;
  iconHref: string;
  tone?: "sky" | "cyan" | "emerald" | "amber";
  sparkline?: number[];
};

const toneClass: Record<NonNullable<Props["tone"]>, string> = {
  sky: "admin-stat-card-icon--sky",
  cyan: "admin-stat-card-icon--cyan",
  emerald: "admin-stat-card-icon--emerald",
  amber: "admin-stat-card-icon--amber",
};

const defaultSpark = [40, 65, 45, 80, 55, 90, 70];

export function AdminStatCard({
  value,
  label,
  hint,
  href,
  iconHref,
  tone = "sky",
  sparkline = defaultSpark,
}: Props) {
  const max = Math.max(...sparkline, 1);

  return (
    <Link href={href} className="admin-stat-card-enriched group h-full">
      <div className="flex items-start gap-3">
        <span className={`admin-stat-card-icon ${toneClass[tone]}`} aria-hidden>
          <AdminNavIcon href={iconHref} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="admin-stat-value">{value}</p>
          <p className="admin-stat-label">{label}</p>
          {hint ? <p className="admin-stat-hint">{hint}</p> : null}
        </div>
      </div>
      <div className="admin-stat-sparkline" aria-hidden>
        {sparkline.map((h, i) => (
          <span key={i} style={{ height: `${Math.max(20, (h / max) * 100)}%` }} />
        ))}
      </div>
    </Link>
  );
}
