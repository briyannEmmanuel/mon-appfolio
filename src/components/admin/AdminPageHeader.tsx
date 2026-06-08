import type { ReactNode } from "react";
import { adminPageIntroClass, adminPageTitleClass } from "@/lib/admin/ui-classes";

type Props = {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
};

export function AdminPageHeader({ title, description, action }: Props) {
  return (
    <header className="admin-page-header">
      <div className="min-w-0">
        <h1 className={adminPageTitleClass}>{title}</h1>
        {description ? <p className={adminPageIntroClass}>{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
