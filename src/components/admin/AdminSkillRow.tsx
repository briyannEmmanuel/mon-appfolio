import { deleteSkill, updateSkill } from "@/app/admin/(protected)/actions/skills";
import { TrashIcon } from "@/components/admin/adminIcons";
import { SKILL_CATEGORY_OPTIONS, getSkillCategoryMeta } from "@/lib/admin/skill-categories";
import { adminInputClass } from "@/lib/admin/ui-classes";

type Props = {
  id: string;
  label: string;
  category: string;
  order: number;
  grouped?: boolean;
};

function SaveIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function AdminSkillRow({ id, label, category, order, grouped = false }: Props) {
  const categoryMeta = getSkillCategoryMeta(category);

  return (
    <li className="admin-skill-item">
      <form action={updateSkill} className="admin-skill-form">
        <input type="hidden" name="id" value={id} />

        <div className="admin-skill-layout">
          <span className="admin-skill-order" title="Ordre d'affichage">
            {order}
          </span>

          <input
            id={`skill-label-${id}`}
            name="label"
            defaultValue={label}
            required
            placeholder="Libellé affiché sur le site"
            aria-label="Libellé"
            className={`${adminInputClass} admin-skill-input-label`}
          />

          <select
            id={`skill-category-${id}`}
            name="category"
            defaultValue={categoryMeta.value}
            aria-label="Catégorie"
            title={grouped ? "Déplacer vers une autre catégorie" : "Catégorie"}
            className={`admin-skill-cat-select admin-skill-cat-select--${categoryMeta.tone}${grouped ? " admin-skill-cat-select--compact" : ""}`}
          >
            {SKILL_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <input
            id={`skill-order-${id}`}
            name="order"
            type="number"
            defaultValue={order}
            aria-label="Ordre"
            title="Ordre d'affichage"
            className={`${adminInputClass} admin-skill-input-order`}
          />

          <div className="admin-skill-actions">
            <button type="submit" className="admin-list-action" aria-label="Enregistrer" title="Enregistrer">
              <SaveIcon />
            </button>
            <button
              formAction={deleteSkill}
              type="submit"
              className="admin-list-action admin-list-action--danger"
              aria-label="Supprimer"
              title="Supprimer"
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      </form>
    </li>
  );
}
