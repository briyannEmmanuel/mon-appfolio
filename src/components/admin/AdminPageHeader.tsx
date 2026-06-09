import type { ReactNode } from "react";
import { adminPageIntroClass } from "@/lib/admin/ui-classes";

type Props = {
  /** Conservé pour compatibilité ; le titre est affiché dans le fil d'Ariane. */
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
};

export function AdminPageHeader({ description, action }: Props) {
  if (!description && !action) return null;

  return (
    <header className="admin-page-header">
      {description ? (
        <div className="min-w-0">
          <p className={adminPageIntroClass}>{description}</p>
        </div>
      ) : (
        <div className="min-w-0" />
      )}
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
