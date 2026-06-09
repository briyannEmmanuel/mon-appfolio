type WizardStep = {
  id: string;
  label: string;
  description: string;
};

type Props = {
  steps: readonly WizardStep[];
  currentStep: number;
  onStepClick: (index: number) => void;
  maxReachableStep: number;
};

function CheckIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function AdminWizardStepper({ steps, currentStep, onStepClick, maxReachableStep }: Props) {
  const progress = ((currentStep + 1) / steps.length) * 100;
  const current = steps[currentStep];

  return (
    <div className="admin-profile-stepper">
      <div className="admin-profile-stepper-head">
        <p className="admin-profile-stepper-eyebrow">
          Étape {currentStep + 1} sur {steps.length}
        </p>
        <h3 className="admin-profile-stepper-title">{current.label}</h3>
        <p className="admin-profile-stepper-desc">{current.description}</p>
      </div>

      <div className="admin-profile-stepper-progress" aria-hidden>
        <div className="admin-profile-stepper-progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <ol className="admin-profile-track" aria-label="Étapes du formulaire">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isDone = index < currentStep;
          const isReachable = index <= maxReachableStep;

          return (
            <li key={step.id} className="admin-profile-track-item">
              <button
                type="button"
                className={`admin-profile-track-btn${isActive ? " admin-profile-track-btn--active" : ""}${isDone ? " admin-profile-track-btn--done" : ""}`}
                onClick={() => isReachable && onStepClick(index)}
                disabled={!isReachable}
                aria-current={isActive ? "step" : undefined}
                title={step.label}
              >
                {isDone && !isActive ? <CheckIcon /> : <span>{index + 1}</span>}
              </button>
              {index < steps.length - 1 ? (
                <span
                  className={`admin-profile-track-line${index < currentStep ? " admin-profile-track-line--done" : ""}`}
                  aria-hidden
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
