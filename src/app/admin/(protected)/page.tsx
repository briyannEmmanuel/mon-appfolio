import type { Metadata } from "next";
import Link from "next/link";
import { AdminActivityFeed } from "@/components/admin/AdminActivityFeed";
import { AdminDashboardHero } from "@/components/admin/AdminDashboardHero";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { AdminStatCard } from "@/components/admin/AdminStatCard";
import { ADMIN_NAV } from "@/config/admin-nav";
import { getAdminDashboardStats, getAdminRecentActivity } from "@/lib/db/queries/admin";
import { getProfile } from "@/lib/db/queries/profile";

export const metadata: Metadata = {
  title: "Admin",
};

const QUICK_LINKS = ADMIN_NAV.filter((item) => item.href !== "/admin");

export default async function AdminDashboardPage() {
  const [stats, activity, profile] = await Promise.all([
    getAdminDashboardStats(),
    getAdminRecentActivity(6),
    getProfile(),
  ]);

  const priorities = [
    stats.unreadMessages > 0
      ? {
          href: "/admin/messages",
          label: `${stats.unreadMessages} message${stats.unreadMessages > 1 ? "s" : ""} non lu${stats.unreadMessages > 1 ? "s" : ""}`,
          alert: true,
        }
      : null,
    stats.projectDrafts > 0
      ? {
          href: "/admin/projets",
          label: `${stats.projectDrafts} projet${stats.projectDrafts > 1 ? "s" : ""} en brouillon`,
          alert: false,
        }
      : null,
    stats.designDrafts > 0
      ? {
          href: "/admin/designs",
          label: `${stats.designDrafts} design${stats.designDrafts > 1 ? "s" : ""} en brouillon`,
          alert: false,
        }
      : null,
  ].filter(Boolean) as { href: string; label: string; alert: boolean }[];

  return (
    <div>
      <AdminDashboardHero name={profile?.name?.trim() || "Portfolio"} />

      <div className="admin-bento mb-6">
        <AdminStatCard
          value={stats.projects}
          label="Projets"
          hint={
            stats.projectDrafts > 0
              ? `${stats.projectDrafts} brouillon${stats.projectDrafts > 1 ? "s" : ""}`
              : "Tous publiés"
          }
          href="/admin/projets"
          iconHref="/admin/projets"
          tone="sky"
          sparkline={[30, 55, 40, 70, 50, 85, 65]}
        />
        <AdminStatCard
          value={stats.designs}
          label="Designs"
          hint={
            stats.designDrafts > 0
              ? `${stats.designDrafts} brouillon${stats.designDrafts > 1 ? "s" : ""}`
              : "Tous publiés"
          }
          href="/admin/designs"
          iconHref="/admin/designs"
          tone="cyan"
          sparkline={[50, 35, 60, 45, 75, 55, 80]}
        />
        <AdminStatCard
          value={stats.unreadMessages}
          label="Messages non lus"
          hint={stats.messages > 0 ? `${stats.messages} au total` : "Aucun message"}
          href="/admin/messages"
          iconHref="/admin/messages"
          tone="amber"
          sparkline={[20, 40, 25, 55, 30, 45, 35]}
        />
        <AdminStatCard
          value={stats.services + stats.skills}
          label="Services & compétences"
          hint={`${stats.services} · ${stats.skills}`}
          href="/admin/services"
          iconHref="/admin/services"
          tone="emerald"
          sparkline={[60, 70, 65, 80, 75, 90, 85]}
        />
      </div>

      <div className="admin-bento mb-6">
        <section className="admin-glass-card admin-bento-span-2 overflow-hidden">
          <div className="admin-card-header">
            <h2 className="admin-section-title">Activité récente</h2>
            <p className="mt-0.5 text-xs text-slate-500">Timeline des dernières actions</p>
          </div>
          <AdminActivityFeed items={activity} />
        </section>

        <section className="admin-glass-card admin-bento-span-2 overflow-hidden">
          <div className="admin-card-header">
            <h2 className="admin-section-title">À traiter</h2>
            <p className="mt-0.5 text-xs text-slate-500">Priorités du moment</p>
          </div>
          <div className="p-4">
            {priorities.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">Tout est à jour — bravo.</p>
            ) : (
              <ul className="admin-priority-list">
                {priorities.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className={`admin-priority-item ${item.alert ? "admin-priority-item--alert" : ""}`}
                    >
                      <span aria-hidden>{item.alert ? "⚡" : "○"}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <section>
        <h2 className="admin-section-title mb-3">Accès rapide</h2>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {QUICK_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="admin-quick-tile">
              <span className="admin-quick-tile-icon">
                <AdminNavIcon href={item.href} className="h-5 w-5" />
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
