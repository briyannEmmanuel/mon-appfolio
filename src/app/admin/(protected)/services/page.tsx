import type { Metadata } from "next";
import { createService, deleteService, updateService } from "@/app/admin/(protected)/actions/services";
import { listServicesAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Services (admin)",
};

const field =
  "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";

export default async function AdminServicesPage() {
  const services = await listServicesAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Services</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Offres affichées sur la page Services du site public.</p>

      <form action={createService} className="mt-8 max-w-2xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Ajouter un service</h2>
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
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Ajouter
        </button>
      </form>

      <ul className="mt-10 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
        {services.length === 0 ? (
          <li className="p-6 text-sm text-zinc-500">Aucun service.</li>
        ) : (
          services.map((s) => (
            <li key={s.id} className="p-4">
              <form action={updateService} className="space-y-3">
                <input type="hidden" name="id" value={s.id} />
                <div className="grid gap-3 md:grid-cols-[1fr_110px]">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Titre</label>
                    <input name="title" defaultValue={s.title} required className={field} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Ordre</label>
                    <input name="order" type="number" defaultValue={s.order} className={field} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Description</label>
                  <textarea name="description" defaultValue={s.description} required rows={3} className={field} />
                </div>
                <div className="flex items-center gap-4">
                  <button type="submit" className="text-sm font-medium text-zinc-700 underline dark:text-zinc-300">
                    Enregistrer
                  </button>
                  <button formAction={deleteService} type="submit" className="text-sm text-red-600 dark:text-red-400">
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
