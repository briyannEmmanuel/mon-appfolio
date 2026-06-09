import { PROFILE_STEPS } from "@/lib/admin/profile-steps";
import { AdminWizardStepper } from "@/components/admin/AdminWizardStepper";

type Props = {
  currentStep: number;
  onStepClick: (index: number) => void;
  maxReachableStep: number;
};

export function AdminProfileStepper(props: Props) {
  return <AdminWizardStepper steps={PROFILE_STEPS} {...props} />;
}
