import { SKILL_CATEGORY_OPTIONS, type SkillCategoryValue } from "@/lib/admin/skill-categories";

type Props = {
  name?: string;
  defaultValue?: SkillCategoryValue;
};

export function AdminSkillCategoryPicker({ name = "category", defaultValue = "tech" }: Props) {
  return (
    <div className="admin-skill-cat-picker" role="radiogroup" aria-label="Catégorie">
      {SKILL_CATEGORY_OPTIONS.map((option) => (
        <label
          key={option.value}
          className={`admin-skill-cat-pill admin-skill-cat-pill--${option.tone}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={option.value === defaultValue}
            className="admin-skill-cat-pill-input"
          />
          <span className="admin-skill-cat-pill-label">{option.label}</span>
          <span className="admin-skill-cat-pill-desc">{option.description}</span>
        </label>
      ))}
    </div>
  );
}
