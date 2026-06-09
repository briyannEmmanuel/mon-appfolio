"use client";

import { createContext, useContext } from "react";

type FormWizardContextValue = {
  formId: string;
  currentStep: number;
};

const FormWizardContext = createContext<FormWizardContextValue | null>(null);

export function AdminFormWizardProvider({
  value,
  children,
}: {
  value: FormWizardContextValue;
  children: React.ReactNode;
}) {
  return <FormWizardContext.Provider value={value}>{children}</FormWizardContext.Provider>;
}

export function useAdminFormWizard() {
  const ctx = useContext(FormWizardContext);
  if (!ctx) throw new Error("useAdminFormWizard must be used within AdminFormWizard");
  return ctx;
}

export function useAdminFormWizardOptional() {
  return useContext(FormWizardContext);
}
