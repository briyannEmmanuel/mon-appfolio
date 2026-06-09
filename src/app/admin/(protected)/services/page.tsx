import type { Metadata } from "next";
import Link from "next/link";
import { createService } from "@/app/admin/(protected)/actions/services";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminServicesBoard } from "@/components/admin/AdminServicesBoard";
import { listServicesAdmin } from "@/lib/db/queries/admin";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

export const metadata: Metadata = {
  title: "Services (admin)",
};

type Props = { searchParams: Promise<{ add?: string }> };

export default async function AdminServicesPage({ searchParams }: Props) {
  const { add: addParam } = await searchParams;
  const showAddForm = addParam === "1";
  const services = await listServicesAdmin();

  return (
    <div>
      <AdminPageHeader
        description="Organisez vos offres comme elles apparaissent sur la page Services."
        action={
          showAddForm ? (
            <Link href="/admin/services" className="admin-btn-secondary">
              Annuler
            </Link>
          ) : (
            <Link href="/admin/services?add=1" className="admin-btn-primary">
              + Ajouter
            </Link>
          )
        }
      />

      <div className="mt-6 space-y-6">
        {showAddForm ? (
          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header">
              <h2 className="admin-section-title">Nouveau service</h2>
              <p className="admin-form-section-desc mt-1">
                Il apparaîtra sous forme de carte sur votre page Services publique.
              </p>
            </div>
            <form action={createService} className="space-y-5 p-5 pt-0">
              <div>
                <label htmlFor="service-new-title" className={adminLabelClass}>
                  Titre
                </label>
                <input
                  id="service-new-title"
                  name="title"
                  required
                  placeholder="Ex. Développement web"
                  className={adminInputClass}
                  autoFocus
                />
              </div>
              <div>
                <label htmlFor="service-new-description" className={adminLabelClass}>
                  Description
                </label>
                <textarea
                  id="service-new-description"
                  name="description"
                  required
                  rows={4}
                  placeholder="Décrivez brièvement cette offre…"
                  className={adminInputClass}
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button type="submit" className="admin-btn-primary">
                  Ajouter
                </button>
                <Link href="/admin/services" className="admin-btn-secondary">
                  Annuler
                </Link>
              </div>
            </form>
          </section>
        ) : services.length === 0 ? (
          <section className="admin-glass-card overflow-hidden">
            <AdminEmptyState
              title="Aucun service"
              description="Ajoutez votre première offre pour alimenter la page Services."
              action={
                <Link href="/admin/services?add=1" className="admin-btn-primary">
                  + Ajouter
                </Link>
              }
            />
          </section>
        ) : (
          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="admin-section-title">Services</h2>
                <p className="admin-form-section-desc mt-1">
                  Affichage miroir de la page Services — cartes en grille
                </p>
              </div>
              <span className="admin-count-badge">
                {services.length} au total
              </span>
            </div>
            <div className="p-4 pt-0">
              <AdminServicesBoard services={services} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
