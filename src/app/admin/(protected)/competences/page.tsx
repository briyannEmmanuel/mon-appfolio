import type { Metadata } from "next";
import Link from "next/link";
import { createSkill } from "@/app/admin/(protected)/actions/skills";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminSkillCategoryPicker } from "@/components/admin/AdminSkillCategoryPicker";
import { AdminSkillsBoard } from "@/components/admin/AdminSkillsBoard";
import { listSkillsAdmin } from "@/lib/db/queries/admin";
import { normalizeSkillCategory, type SkillCategoryValue } from "@/lib/admin/skill-categories";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

export const metadata: Metadata = {
  title: "Compétences (admin)",
};

type Props = { searchParams: Promise<{ add?: string; category?: string }> };

export default async function AdminSkillsPage({ searchParams }: Props) {
  const { add: addParam, category: categoryParam } = await searchParams;
  const showAddForm = addParam === "1";
  const defaultCategory = normalizeSkillCategory(categoryParam ?? "tech") as SkillCategoryValue;
  const skills = await listSkillsAdmin();

  return (
    <div>
      <AdminPageHeader
        description="Organisez vos compétences par catégorie, comme sur la page À propos."
        action={
          showAddForm ? (
            <Link href="/admin/competences" className="admin-btn-secondary">
              Annuler
            </Link>
          ) : (
            <Link href="/admin/competences?add=1" className="admin-btn-primary">
              + Ajouter
            </Link>
          )
        }
      />

      <div className="mt-6 space-y-6">
        {showAddForm ? (
          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header">
              <h2 className="admin-section-title">Nouvelle compétence</h2>
              <p className="admin-form-section-desc mt-1">
                Elle apparaîtra sous forme de pastille sur votre page À propos.
              </p>
            </div>
            <form action={createSkill} className="space-y-5 p-5 pt-0">
              <div>
                <label htmlFor="skill-new-label" className={adminLabelClass}>
                  Libellé
                </label>
                <input
                  id="skill-new-label"
                  name="label"
                  required
                  placeholder="Ex. React / Next.js"
                  className={adminInputClass}
                  autoFocus
                />
              </div>
              <div>
                <span className={adminLabelClass}>Catégorie</span>
                <AdminSkillCategoryPicker defaultValue={defaultCategory} />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button type="submit" className="admin-btn-primary">
                  Ajouter
                </button>
                <Link href="/admin/competences" className="admin-btn-secondary">
                  Annuler
                </Link>
              </div>
            </form>
          </section>
        ) : skills.length === 0 ? (
          <section className="admin-glass-card overflow-hidden">
            <AdminEmptyState
              title="Aucune compétence"
              description="Ajoutez votre première compétence pour alimenter la page À propos."
              action={
                <Link href="/admin/competences?add=1" className="admin-btn-primary">
                  + Ajouter
                </Link>
              }
            />
          </section>
        ) : (
          <section className="admin-glass-card overflow-hidden">
            <div className="admin-card-header flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="admin-section-title">Compétences</h2>
                <p className="admin-form-section-desc mt-1">
                  Affichage miroir de la page À propos — Technique, Design, Autre
                </p>
              </div>
              <span className="admin-count-badge">
                {skills.length} au total
              </span>
            </div>
            <div className="p-4 pt-0">
              <AdminSkillsBoard skills={skills} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
