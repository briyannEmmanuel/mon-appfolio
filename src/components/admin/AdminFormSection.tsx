import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  step?: number;
};

export function AdminFormSection({ title, description, children, step }: Props) {
  return (
    <section className="admin-form-section">
      <header className="admin-form-section-header">
        <h2 className="admin-form-section-title">
          {step !== undefined ? <span className="admin-form-section-num">{String(step).padStart(2, "0")}</span> : null}
          {title}
        </h2>
        {description ? <p className="admin-form-section-desc mt-1">{description}</p> : null}
      </header>
      <div className="admin-form-section-body space-y-4">{children}</div>
    </section>
  );
}
