import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

export function AdminFormSection({ title, description, children }: Props) {
  return (
    <section className="admin-form-section">
      <header className="admin-form-section-header">
        <h2 className="admin-form-section-title">{title}</h2>
        {description ? <p className="admin-form-section-desc">{description}</p> : null}
      </header>
      <div className="admin-form-section-body space-y-4">{children}</div>
    </section>
  );
}
