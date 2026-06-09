import Link from "next/link";
import { adminFirstName } from "@/lib/admin/branding";

type Props = {
  name: string;
};

export function AdminDashboardHero({ name }: Props) {
  const firstName = adminFirstName(name);
  const dateLabel = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="admin-dashboard-hero mb-6">
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="admin-dashboard-hero-title">Bonjour, {firstName}</h1>
          <p className="admin-dashboard-hero-sub">Votre atelier de gestion — {dateLabel}</p>
        </div>
        <div className="relative flex flex-wrap gap-2">
          <Link href="/admin/projets/nouveau" className="admin-btn-hero-light text-sm">
            + Projet
          </Link>
          <Link href="/admin/designs/nouveau" className="admin-btn-hero-light text-sm">
            + Design
          </Link>
        </div>
      </div>
    </div>
  );
}
