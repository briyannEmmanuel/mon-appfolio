import type { Metadata } from "next";
import { createSkill, deleteSkill, updateSkill } from "@/app/admin/(protected)/actions/skills";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listSkillsAdmin } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Compétences (admin)",
};

const field =
  "admin-input";

export default async function AdminSkillsPage() {
  const skills = await listSkillsAdmin();

  return (
    <div>
      <AdminPageHeader
        title="Compétences"
        description={
          <>
            Libellés affichés sur la page À propos. Catégories : <code className="admin-code">tech</code>,{" "}
            <code className="admin-code">design</code>, <code className="admin-code">other</code>.
          </>
        }
      />

      <form action={createSkill} className="admin-card mt-6 max-w-2xl space-y-4 p-6">
        <h2 className="admin-section-title">Ajouter une compétence</h2>
        <div>
          <label htmlFor="label" className="block text-sm font-medium">
            Libellé *
          </label>
          <input id="label" name="label" required className={field} placeholder="React / Next.js" />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium">
            Catégorie
          </label>
          <select id="category" name="category" className={field} defaultValue="tech">
            <option value="tech">tech</option>
            <option value="design">design</option>
            <option value="other">other</option>
          </select>
        </div>
        <button type="submit" className="admin-btn-primary">
          Ajouter
        </button>
      </form>

      <ul className="admin-card admin-list-divider mt-10 divide-y">
        {skills.length === 0 ? (
          <li className="p-6 text-sm text-slate-500">Aucune compétence.</li>
        ) : (
          skills.map((s) => (
            <li key={s.id} className="p-4">
              <form action={updateSkill} className="space-y-3">
                <input type="hidden" name="id" value={s.id} />
                <div className="grid gap-3 md:grid-cols-[1fr_140px_100px]">
                  <div>
                    <label className="admin-label text-xs">Libellé</label>
                    <input name="label" defaultValue={s.label} required className={field} />
                  </div>
                  <div>
                    <label className="admin-label text-xs">Catégorie</label>
                    <select name="category" defaultValue={s.category} className={field}>
                      <option value="tech">tech</option>
                      <option value="design">design</option>
                      <option value="other">other</option>
                    </select>
                  </div>
                  <div>
                    <label className="admin-label text-xs">Ordre</label>
                    <input name="order" type="number" defaultValue={s.order} className={field} />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button type="submit" className="admin-link-action">
                    Enregistrer
                  </button>
                  <button formAction={deleteSkill} type="submit" className="text-sm text-red-600">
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
