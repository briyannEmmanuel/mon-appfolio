import Link from "next/link";
import { AdminServiceRow } from "@/components/admin/AdminServiceRow";

type Service = {
  id: string;
  title: string;
  description: string;
  order: number;
};

type Props = {
  services: Service[];
};

export function AdminServicesBoard({ services }: Props) {
  const sorted = [...services].sort((a, b) => a.order - b.order);

  return (
    <div className="admin-services-board">
      <div className="admin-service-overview">
        <div className="admin-service-overview-item admin-service-overview-item--primary">
          <span className="admin-service-overview-dot" aria-hidden />
          <span className="admin-service-overview-label">
            {sorted.length} offre{sorted.length !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="admin-service-overview-item">
          <span className="admin-service-overview-label">Tri par ordre croissant</span>
        </div>
        <div className="admin-service-overview-item">
          <span className="admin-service-overview-label">Grille 3 colonnes sur /services</span>
        </div>
      </div>

      <section className="admin-service-section" aria-labelledby="services-section-title">
        <header className="admin-service-section-header">
          <div className="admin-service-section-heading">
            <h3 id="services-section-title" className="admin-service-section-title">
              Offres affichées
            </h3>
            <p className="admin-service-section-desc">
              Chaque carte correspond à un bloc visible sur votre page Services publique.
            </p>
          </div>
          <div className="admin-service-section-meta">
            <span className="admin-count-badge">
              {sorted.length} élément{sorted.length !== 1 ? "s" : ""}
            </span>
            <Link href="/admin/services?add=1" className="admin-service-section-add">
              + Ajouter
            </Link>
          </div>
        </header>

        <ul className="admin-offer-list">
          {sorted.map((service) => (
            <AdminServiceRow
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              order={service.order}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}
