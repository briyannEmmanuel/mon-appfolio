"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminProfilePreview } from "@/components/admin/AdminProfilePreview";
import { AdminProfileReviewItem } from "@/components/admin/AdminProfileReviewItem";
import { AdminProfileStepper } from "@/components/admin/AdminProfileStepper";
import { AdminUploader } from "@/components/admin/AdminUploader";
import { PROFILE_STEP_COUNT } from "@/lib/admin/profile-steps";
import { adminBtnSecondaryClass, adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  defaults: {
    name: string;
    title: string;
    bio: string;
    valuesText: string;
    workMethod: string;
    photoUrl: string;
    email: string;
    linkedin: string;
    github: string;
    behance: string;
    dribbble: string;
  };
};

function buildFormData(values: Props["defaults"]) {
  const fd = new FormData();
  fd.set("name", values.name);
  fd.set("title", values.title);
  fd.set("bio", values.bio);
  fd.set("valuesText", values.valuesText);
  fd.set("workMethod", values.workMethod);
  fd.set("photoUrl", values.photoUrl);
  fd.set("email", values.email);
  fd.set("linkedin", values.linkedin);
  fd.set("github", values.github);
  fd.set("behance", values.behance);
  fd.set("dribbble", values.dribbble);
  return fd;
}

export function AdminProfileForm({ action, defaults }: Props) {
  const identityComplete =
    defaults.name.trim().length > 0 &&
    defaults.title.trim().length > 0 &&
    defaults.bio.trim().length > 0;

  const [step, setStep] = useState(0);
  const [maxReachableStep, setMaxReachableStep] = useState(
    identityComplete ? PROFILE_STEP_COUNT - 1 : 0,
  );
  const [stepError, setStepError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [photoUrl, setPhotoUrl] = useState(defaults.photoUrl);
  const [name, setName] = useState(defaults.name);
  const [title, setTitle] = useState(defaults.title);
  const [bio, setBio] = useState(defaults.bio);
  const [valuesText, setValuesText] = useState(defaults.valuesText);
  const [workMethod, setWorkMethod] = useState(defaults.workMethod);
  const [email, setEmail] = useState(defaults.email);
  const [linkedin, setLinkedin] = useState(defaults.linkedin);
  const [github, setGithub] = useState(defaults.github);
  const [behance, setBehance] = useState(defaults.behance);
  const [dribbble, setDribbble] = useState(defaults.dribbble);

  const formValues = {
    name,
    title,
    bio,
    valuesText,
    workMethod,
    photoUrl,
    email,
    linkedin,
    github,
    behance,
    dribbble,
  };

  const isFirst = step === 0;
  const isLast = step === PROFILE_STEP_COUNT - 1;

  function validateStep(index: number): boolean {
    if (index === 0) {
      if (!name.trim() || !title.trim() || !bio.trim()) {
        setStepError("Nom, titre et bio sont obligatoires.");
        return false;
      }
    }
    setStepError(null);
    return true;
  }

  function goToStep(index: number) {
    if (index > 0 && (!name.trim() || !title.trim() || !bio.trim())) {
      setStepError("Complétez d'abord l'identité (étape 1).");
      setStep(0);
      return;
    }
    setStep(index);
    setStepError(null);
  }

  function handleNext() {
    if (!validateStep(step)) return;
    const next = Math.min(step + 1, PROFILE_STEP_COUNT - 1);
    setMaxReachableStep((prev) => Math.max(prev, next));
    setStep(next);
    setStepError(null);
  }

  function handlePrev() {
    setStep((prev) => Math.max(prev - 1, 0));
    setStepError(null);
  }

  async function handleSave() {
    if (!validateStep(0)) {
      setStep(0);
      return;
    }
    setSaving(true);
    setStepError(null);
    try {
      await action(buildFormData(formValues));
    } catch {
      setStepError("Impossible d'enregistrer le profil. Réessayez.");
      setSaving(false);
    }
  }

  return (
    <div className="admin-profile-studio">
      <aside className="admin-profile-aside">
        <AdminProfilePreview
          name={name}
          title={title}
          bio={bio}
          photoUrl={photoUrl}
          email={email}
          linkedin={linkedin}
          github={github}
          behance={behance}
          dribbble={dribbble}
          currentStep={step}
        />
        <Link href="/" target="_blank" rel="noopener noreferrer" className="admin-profile-site-link">
          <span>Voir l&apos;accueil</span>
          <span aria-hidden>↗</span>
        </Link>
      </aside>

      <div className="admin-profile-form">
        <div className="admin-glass-card overflow-hidden">
          <AdminProfileStepper
            currentStep={step}
            maxReachableStep={maxReachableStep}
            onStepClick={goToStep}
          />

          <div className="admin-profile-step-panel">
            <div key={step} className="admin-profile-step-content">
              {step === 0 ? (
                <>
                  <div className="admin-profile-fields-grid">
                    <div>
                      <label htmlFor="name" className={adminLabelClass}>
                        Nom
                      </label>
                      <input
                        id="name"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Prénom Nom"
                        className={adminInputClass}
                        autoFocus
                      />
                    </div>
                    <div>
                      <label htmlFor="title" className={adminLabelClass}>
                        Titre / accroche
                      </label>
                      <input
                        id="title"
                        name="title"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Développeur full-stack & designer"
                        className={adminInputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bio" className={adminLabelClass}>
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      required
                      rows={5}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Présentez-vous en quelques lignes…"
                      className={adminInputClass}
                    />
                  </div>
                </>
              ) : null}

              {step === 1 ? (
                <div className="admin-profile-photo-stage">
                  <div className="admin-profile-photo-preview admin-profile-photo-preview--large" aria-hidden={!photoUrl}>
                    {photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photoUrl} alt="" className="admin-profile-photo-preview-img" />
                    ) : (
                      <div className="admin-profile-photo-preview-empty">
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.25}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        <span>Portrait</span>
                      </div>
                    )}
                  </div>
                  <div className="admin-profile-photo-upload">
                    <AdminUploader
                      kind="image"
                      label="Photo de profil"
                      onUploaded={({ url }) => setPhotoUrl(url)}
                    />
                    <p className="admin-profile-step-hint">Optionnel — JPG, PNG ou WebP.</p>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <>
                  <div>
                    <label htmlFor="valuesText" className={adminLabelClass}>
                      Valeurs
                    </label>
                    <textarea
                      id="valuesText"
                      name="valuesText"
                      rows={4}
                      value={valuesText}
                      onChange={(e) => setValuesText(e.target.value)}
                      placeholder="Ce qui guide votre travail au quotidien…"
                      className={adminInputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="workMethod" className={adminLabelClass}>
                      Méthode de travail
                    </label>
                    <textarea
                      id="workMethod"
                      name="workMethod"
                      rows={4}
                      value={workMethod}
                      onChange={(e) => setWorkMethod(e.target.value)}
                      placeholder="Comment vous menez vos projets…"
                      className={adminInputClass}
                    />
                  </div>
                  <p className="admin-profile-step-hint">Ces champs alimentent la page /a-propos.</p>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <div>
                    <label htmlFor="email" className={adminLabelClass}>
                      Email public
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@exemple.com"
                      className={adminInputClass}
                    />
                  </div>
                  <div className="admin-profile-fields-grid">
                    <div>
                      <label htmlFor="linkedin" className={adminLabelClass}>
                        LinkedIn
                      </label>
                      <input
                        id="linkedin"
                        name="linkedin"
                        type="url"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        placeholder="https://linkedin.com/in/…"
                        className={adminInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="github" className={adminLabelClass}>
                        GitHub
                      </label>
                      <input
                        id="github"
                        name="github"
                        type="url"
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        placeholder="https://github.com/…"
                        className={adminInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="behance" className={adminLabelClass}>
                        Behance
                      </label>
                      <input
                        id="behance"
                        name="behance"
                        type="url"
                        value={behance}
                        onChange={(e) => setBehance(e.target.value)}
                        placeholder="https://behance.net/…"
                        className={adminInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="dribbble" className={adminLabelClass}>
                        Dribbble
                      </label>
                      <input
                        id="dribbble"
                        name="dribbble"
                        type="url"
                        value={dribbble}
                        onChange={(e) => setDribbble(e.target.value)}
                        placeholder="https://dribbble.com/…"
                        className={adminInputClass}
                      />
                    </div>
                  </div>
                </>
              ) : null}

              {step === 4 ? (
                <div className="admin-profile-review">
                  <ul className="admin-profile-review-list">
                    <AdminProfileReviewItem
                      label="Identité"
                      status={name.trim() ? "Complète" : "À compléter"}
                      done={Boolean(name.trim() && title.trim() && bio.trim())}
                    />
                    <AdminProfileReviewItem
                      label="Photo"
                      status={photoUrl.trim() ? "Ajoutée" : "Non renseignée"}
                      done={Boolean(photoUrl.trim())}
                    />
                    <AdminProfileReviewItem
                      label="Page À propos"
                      status={valuesText.trim() || workMethod.trim() ? "Renseignée" : "Optionnelle"}
                      done={Boolean(valuesText.trim() || workMethod.trim())}
                    />
                    <AdminProfileReviewItem
                      label="Contact & réseaux"
                      status={
                        email.trim() || linkedin.trim() || github.trim() || behance.trim() || dribbble.trim()
                          ? "Renseigné"
                          : "Optionnel"
                      }
                      done={Boolean(
                        email.trim() || linkedin.trim() || github.trim() || behance.trim() || dribbble.trim(),
                      )}
                    />
                  </ul>
                  <p className="admin-profile-step-hint admin-profile-step-hint--center">
                    Tout est prêt ? Enregistrez pour publier sur le site.
                  </p>
                </div>
              ) : null}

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
                <span />
              )}

              {isLast ? (
                <button
                  type="button"
                  onClick={handleSave}
                  className="admin-btn-primary"
                  disabled={saving}
                >
                  {saving ? "Enregistrement…" : "Enregistrer le profil"}
                </button>
              ) : (
                <button type="button" onClick={handleNext} className="admin-btn-primary">
                  Suivant
                </button>
              )}
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
