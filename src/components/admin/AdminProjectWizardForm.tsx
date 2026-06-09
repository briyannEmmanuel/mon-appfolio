"use client";

import type { ReactNode } from "react";
import { AdminContentLivePreview } from "@/components/admin/AdminContentLivePreview";
import { AdminFormWizard } from "@/components/admin/AdminFormWizard";
import { AdminImageGalleryField } from "@/components/admin/AdminImageGalleryField";
import { AdminWizardReviewStep } from "@/components/admin/AdminWizardReviewStep";
import { PROJECT_WIZARD_STEPS } from "@/lib/admin/project-steps";
import { PROJECT_REVIEW_CHECKS, validateProjectStep } from "@/lib/admin/wizard-validation";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Defaults = {
  title?: string;
  slug?: string;
  category?: string;
  description?: string;
  stack?: string;
  role?: string;
  results?: string;
  demoUrl?: string;
  repoUrl?: string;
  caseStudyUrl?: string;
  imageLines?: string;
  published?: boolean;
  order?: number;
  thumbnailUrl?: string | null;
  publicPath?: string | null;
};

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
  cancelHref: string;
  hiddenFields?: ReactNode;
  unlockAllSteps?: boolean;
  defaults?: Defaults;
};

export function AdminProjectWizardForm({
  action,
  submitLabel,
  cancelHref,
  hiddenFields,
  unlockAllSteps = false,
  defaults = {},
}: Props) {
  return (
    <AdminFormWizard
      steps={PROJECT_WIZARD_STEPS}
      action={action}
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      hiddenFields={hiddenFields}
      unlockAllSteps={unlockAllSteps}
      validateStep={validateProjectStep}
      preview={
        <AdminContentLivePreview
          kind="project"
          publicPath={defaults.publicPath}
          initial={{
            title: defaults.title,
            slug: defaults.slug,
            category: defaults.category,
            published: defaults.published,
            imageUrl: defaults.thumbnailUrl ?? null,
          }}
        />
      }
    >
      {[
        <div key="general" className="space-y-4">
          <div>
            <label htmlFor="title" className={adminLabelClass}>
              Titre
            </label>
            <input
              id="title"
              name="title"
              required
              defaultValue={defaults.title}
              placeholder="Nom du projet"
              className={adminInputClass}
              autoFocus
            />
          </div>
          <div>
            <label htmlFor="slug" className={adminLabelClass}>
              Slug {unlockAllSteps ? "" : "(optionnel)"}
            </label>
            <input
              id="slug"
              name="slug"
              defaultValue={defaults.slug}
              required={unlockAllSteps}
              placeholder="mon-projet"
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="category" className={adminLabelClass}>
              Catégorie
            </label>
            <input
              id="category"
              name="category"
              required
              defaultValue={defaults.category}
              placeholder="Web, Mobile, Design…"
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              defaultValue={defaults.description}
              placeholder="Résumé du projet affiché sur le site…"
              className={adminInputClass}
            />
          </div>
        </div>,

        <div key="technical" className="space-y-4">
          <div>
            <label htmlFor="stack" className={adminLabelClass}>
              Stack (virgules)
            </label>
            <input
              id="stack"
              name="stack"
              defaultValue={defaults.stack}
              placeholder="Next.js, TypeScript, Prisma"
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="role" className={adminLabelClass}>
              Rôle
            </label>
            <input id="role" name="role" defaultValue={defaults.role} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="results" className={adminLabelClass}>
              Résultats
            </label>
            <textarea id="results" name="results" rows={3} defaultValue={defaults.results} className={adminInputClass} />
          </div>
          <p className="admin-profile-step-hint">Ces champs enrichissent la fiche projet publique.</p>
        </div>,

        <div key="links" className="space-y-4">
          <div>
            <label htmlFor="demoUrl" className={adminLabelClass}>
              URL démo
            </label>
            <input id="demoUrl" name="demoUrl" type="url" defaultValue={defaults.demoUrl} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="repoUrl" className={adminLabelClass}>
              URL dépôt
            </label>
            <input id="repoUrl" name="repoUrl" type="url" defaultValue={defaults.repoUrl} className={adminInputClass} />
          </div>
          <div>
            <label htmlFor="caseStudyUrl" className={adminLabelClass}>
              URL étude de cas
            </label>
            <input
              id="caseStudyUrl"
              name="caseStudyUrl"
              type="url"
              defaultValue={defaults.caseStudyUrl}
              className={adminInputClass}
            />
          </div>
        </div>,

        <div key="media" className="space-y-4">
          <AdminImageGalleryField variant="project" defaultLines={defaults.imageLines} />
          <label className="admin-profile-publish-toggle">
            <input
              id="published"
              name="published"
              type="checkbox"
              defaultChecked={defaults.published ?? true}
              className="admin-profile-publish-checkbox"
            />
            <span>Publié sur le site</span>
          </label>
          <div>
            <label htmlFor="order" className={adminLabelClass}>
              Ordre d&apos;affichage
            </label>
            <input
              id="order"
              name="order"
              type="number"
              defaultValue={defaults.order ?? 0}
              className={adminInputClass}
            />
          </div>
        </div>,

        <AdminWizardReviewStep
          key="review"
          checks={PROJECT_REVIEW_CHECKS}
          hint="Tout est prêt ? Enregistrez pour mettre à jour la page Projets."
        />,
      ]}
    </AdminFormWizard>
  );
}
