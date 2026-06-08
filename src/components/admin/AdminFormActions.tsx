import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function AdminFormActions({ children }: Props) {
  return (
    <div className="admin-form-actions">
      <div className="admin-form-actions-inner">{children}</div>
    </div>
  );
}
