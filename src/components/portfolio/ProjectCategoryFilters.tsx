import Link from "next/link";

type Props = {
  categories: string[];
  active?: string;
  ariaLabel: string;
  allLabel: string;
};

export function ProjectCategoryFilters({ categories, active, ariaLabel, allLabel }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="navigation" aria-label={ariaLabel}>
      <FilterLink href="/projets" label={allLabel} isActive={!active} />
      {categories.map((cat) => (
        <FilterLink
          key={cat}
          href={`/projets?cat=${encodeURIComponent(cat)}`}
          label={cat}
          isActive={active === cat}
        />
      ))}
    </div>
  );
}

function FilterLink({
  href,
  label,
  isActive,
}: {
  href: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        isActive
          ? "rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
          : "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-500/40 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500/40 dark:hover:text-sky-400"
      }
      aria-current={isActive ? "true" : undefined}
    >
      {label}
    </Link>
  );
}
