import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  preview: ReactNode;
};

export function AdminFormStudio({ children, preview }: Props) {
  return (
    <div className="admin-form-studio">
      <div className="space-y-5">{children}</div>
      <aside className="admin-form-preview">{preview}</aside>
    </div>
  );
}
