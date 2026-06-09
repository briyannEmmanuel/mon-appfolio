import Link from "next/link";
import { AdminSkillRow } from "@/components/admin/AdminSkillRow";
import {
  SKILL_CATEGORY_OPTIONS,
  normalizeSkillCategory,
  type SkillCategoryValue,
} from "@/lib/admin/skill-categories";

type Skill = {
  id: string;
  label: string;
  category: string;
  order: number;
};

type Props = {
  skills: Skill[];
};

export function AdminSkillsBoard({ skills }: Props) {
  const counts = SKILL_CATEGORY_OPTIONS.reduce(
    (acc, option) => {
      acc[option.value] = skills.filter(
        (skill) => normalizeSkillCategory(skill.category) === option.value,
      ).length;
      return acc;
    },
    {} as Record<SkillCategoryValue, number>,
  );

  return (
    <div className="admin-skills-board">
      <div className="admin-skill-overview">
        {SKILL_CATEGORY_OPTIONS.map((option) => (
          <div key={option.value} className={`admin-skill-overview-item admin-skill-overview-item--${option.tone}`}>
            <span className="admin-skill-overview-dot" aria-hidden />
            <span className="admin-skill-overview-label">{option.label}</span>
            <span className="admin-skill-overview-count">{counts[option.value]}</span>
          </div>
        ))}
      </div>

      <div className="admin-skill-sections">
        {SKILL_CATEGORY_OPTIONS.map((option) => {
          const sectionSkills = skills
            .filter((skill) => normalizeSkillCategory(skill.category) === option.value)
            .sort((a, b) => a.order - b.order);

          return (
            <section
              key={option.value}
              className={`admin-skill-section admin-skill-section--${option.tone}`}
              aria-labelledby={`skill-section-${option.value}`}
            >
              <header className="admin-skill-section-header">
                <div className="admin-skill-section-heading">
                  <h3 id={`skill-section-${option.value}`} className="admin-skill-section-title">
                    {option.label}
                  </h3>
                  <p className="admin-skill-section-desc">{option.description}</p>
                </div>
                <div className="admin-skill-section-meta">
                  <span className="admin-count-badge">
                    {sectionSkills.length} élément{sectionSkills.length !== 1 ? "s" : ""}
                  </span>
                  <Link
                    href={`/admin/competences?add=1&category=${option.value}`}
                    className="admin-skill-section-add"
                  >
                    + Ajouter
                  </Link>
                </div>
              </header>

              {sectionSkills.length === 0 ? (
                <p className="admin-skill-section-empty">
                  Aucune compétence dans cette catégorie.{" "}
                  <Link href={`/admin/competences?add=1&category=${option.value}`} className="admin-skill-section-empty-link">
                    En ajouter une
                  </Link>
                </p>
              ) : (
                <ul className="admin-skill-list">
                  {sectionSkills.map((skill) => (
                    <AdminSkillRow
                      key={skill.id}
                      id={skill.id}
                      label={skill.label}
                      category={option.value}
                      order={skill.order}
                      grouped
                    />
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
