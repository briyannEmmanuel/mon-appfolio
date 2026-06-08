import type { Metadata } from "next";
import { createService, deleteService, updateService } from "@/app/admin/(protected)/actions/services";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listServicesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Services (admin)",
};

const field =
  "admin-input";

export default async function AdminServicesPage() {
  const services = await listServicesAdmin();

  return (
    <div>
      <AdminPageHeader
        title="Services"
        description="Offres affichées sur la page Services du site public."
      />

      <form action={createService} className="admin-card mt-6 max-w-2xl space-y-4 p-6">
        <h2 className="admin-section-title">Ajouter un service</h2>
        <div>
          <label htmlFor="title" className="block text-sm font-medium">
            Titre *
          </label>
          <input id="title" name="title" required className={field} />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium">
            Description *
          </label>
          <textarea id="description" name="description" required rows={4} className={field} />
        </div>
        <button type="submit" className="admin-btn-primary">
          Ajouter
        </button>
      </form>

      <ul className="mt-10 admin-list-divider divide-y admin-card">
        {services.length === 0 ? (
          <li className="p-6 text-sm text-slate-500">Aucun service.</li>
        ) : (
          services.map((s) => (
            <li key={s.id} className="p-4">
              <form action={updateService} className="space-y-3">
                <input type="hidden" name="id" value={s.id} />
                <div className="grid gap-3 md:grid-cols-[1fr_110px]">
                  <div>
                    <label className="block text-xs font-medium text-slate-600">Titre</label>
                    <input name="title" defaultValue={s.title} required className={field} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600">Ordre</label>
                    <input name="order" type="number" defaultValue={s.order} className={field} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600">Description</label>
                  <textarea name="description" defaultValue={s.description} required rows={3} className={field} />
                </div>
                <div className="flex items-center gap-4">
                  <button type="submit" className="admin-link-action">
                    Enregistrer
                  </button>
                  <button formAction={deleteService} type="submit" className="text-sm text-red-600">
                    Supprimer
                  </button>
                </div>
              </form>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
