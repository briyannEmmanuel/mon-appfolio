"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { AdminFormWizardProvider } from "@/components/admin/admin-form-wizard-context";
import { AdminWizardStepper } from "@/components/admin/AdminWizardStepper";
import { adminBtnSecondaryClass } from "@/lib/admin/ui-classes";

type WizardStep = {
  id: string;
  label: string;
  description: string;
};

type Props = {
  steps: readonly WizardStep[];
  preview: ReactNode;
  children: ReactNode[];
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  cancelHref: string;
  hiddenFields?: ReactNode;
  unlockAllSteps?: boolean;
  validateStep?: (stepIndex: number, form: HTMLFormElement) => string | null;
};

export function AdminFormWizard({
  steps,
  preview,
  children,
  action,
  submitLabel,
  cancelHref,
  hiddenFields,
  unlockAllSteps = false,
  validateStep,
}: Props) {
  const formId = useId().replace(/:/g, "");
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [maxReachableStep, setMaxReachableStep] = useState(unlockAllSteps ? steps.length - 1 : 0);
  const [stepError, setStepError] = useState<string | null>(null);

  const panels = children.slice(0, steps.length);
  const isFirst = step === 0;
  const isLast = step === steps.length - 1;

  function goToStep(index: number) {
    if (index > 0 && validateStep && formRef.current) {
      const err = validateStep(0, formRef.current);
      if (err) {
        setStepError(err);
        setStep(0);
        return;
      }
    }
    setStep(index);
    setStepError(null);
  }

  function handleNext() {
    if (formRef.current && validateStep) {
      const err = validateStep(step, formRef.current);
      if (err) {
        setStepError(err);
        return;
      }
    }
    const next = Math.min(step + 1, steps.length - 1);
    setMaxReachableStep((prev) => Math.max(prev, next));
    setStep(next);
    setStepError(null);
  }

  function handlePrev() {
    setStep((prev) => Math.max(prev - 1, 0));
    setStepError(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isLast) {
      handleNext();
      return;
    }
    if (formRef.current && validateStep) {
      const err = validateStep(0, formRef.current);
      if (err) {
        setStepError(err);
        setStep(0);
        return;
      }
    }
    setStepError(null);
    await action(new FormData(e.currentTarget));
  }

  return (
    <AdminFormWizardProvider value={{ formId, currentStep: step }}>
      <div className="admin-profile-studio">
        <aside className="admin-profile-aside">{preview}</aside>

        <form
          id={formId}
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="admin-profile-form"
        >
          {hiddenFields}

          <div className="admin-glass-card overflow-hidden">
            <AdminWizardStepper
              steps={steps}
              currentStep={step}
              maxReachableStep={maxReachableStep}
              onStepClick={goToStep}
            />

            <div className="admin-profile-step-panel">
              <div key={step} className="admin-profile-step-content">
                {panels.map((panel, index) => (
                  <div key={steps[index]?.id ?? index} hidden={step !== index}>
                    {panel}
                  </div>
                ))}
                {stepError ? (
                  <p className="admin-profile-step-error" role="alert">
                    {stepError}
                  </p>
                ) : null}
              </div>

              <footer className="admin-profile-footer admin-profile-step-footer">
                {!isFirst ? (
                  <button type="button" onClick={handlePrev} className={adminBtnSecondaryClass}>
                    Précédent
                  </button>
                ) : (
                  <Link href={cancelHref} className={adminBtnSecondaryClass}>
                    Annuler
                  </Link>
                )}

                <button type="submit" className="admin-btn-primary">
                  {isLast ? submitLabel : "Suivant"}
                </button>
              </footer>
            </div>
          </div>
        </form>
      </div>
    </AdminFormWizardProvider>
  );
}
