"use client";

import { useEffect, useState } from "react";
import { AdminProfileReviewItem } from "@/components/admin/AdminProfileReviewItem";
import { useAdminFormWizard } from "@/components/admin/admin-form-wizard-context";

export type WizardReviewCheck = {
  label: string;
  done: (fd: FormData) => boolean;
  status: (fd: FormData) => string;
};

type Props = {
  checks: WizardReviewCheck[];
  hint?: string;
};

export function AdminWizardReviewStep({ checks, hint }: Props) {
  const { formId, currentStep } = useAdminFormWizard();
  const [items, setItems] = useState(() => checks.map((c) => ({ label: c.label, status: "—", done: false })));

  useEffect(() => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (!form) return;

    const sync = () => {
      const fd = new FormData(form);
      setItems(
        checks.map((check) => ({
          label: check.label,
          status: check.status(fd),
          done: check.done(fd),
        })),
      );
    };

    sync();
    form.addEventListener("input", sync);
    form.addEventListener("change", sync);
    return () => {
      form.removeEventListener("input", sync);
      form.removeEventListener("change", sync);
    };
  }, [checks, formId, currentStep]);

  return (
    <div className="admin-profile-review">
      <ul className="admin-profile-review-list">
        {items.map((item) => (
          <AdminProfileReviewItem key={item.label} label={item.label} status={item.status} done={item.done} />
        ))}
      </ul>
      {hint ? <p className="admin-profile-step-hint admin-profile-step-hint--center">{hint}</p> : null}
    </div>
  );
}
