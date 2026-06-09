import Link from "next/link";

type Props = {
  basePath: string;
  view: "grid" | "list";
};

export function AdminViewToggle({ basePath, view }: Props) {
  return (
    <div className="admin-view-toggle">
      <Link href={basePath} className={view === "grid" ? "active" : ""}>
        Grille
      </Link>
      <Link href={`${basePath}?view=list`} className={view === "list" ? "active" : ""}>
        Liste
      </Link>
    </div>
  );
}
