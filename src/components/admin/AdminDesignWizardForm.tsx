"use client";

import type { ReactNode } from "react";
import { AdminContentLivePreview } from "@/components/admin/AdminContentLivePreview";
import { AdminFormWizard } from "@/components/admin/AdminFormWizard";
import { AdminImageGalleryField } from "@/components/admin/AdminImageGalleryField";
import { AdminWizardReviewStep } from "@/components/admin/AdminWizardReviewStep";
import { DESIGN_WIZARD_STEPS } from "@/lib/admin/design-steps";
import { DESIGN_REVIEW_CHECKS, validateDesignStep } from "@/lib/admin/wizard-validation";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Defaults = {
  title?: string;
  slug?: string;
  description?: string;
  tags?: string;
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

export function AdminDesignWizardForm({
  action,
  submitLabel,
  cancelHref,
  hiddenFields,
  unlockAllSteps = false,
  defaults = {},
}: Props) {
  return (
    <AdminFormWizard
      steps={DESIGN_WIZARD_STEPS}
      action={action}
      submitLabel={submitLabel}
      cancelHref={cancelHref}
      hiddenFields={hiddenFields}
      unlockAllSteps={unlockAllSteps}
      validateStep={validateDesignStep}
      preview={
        <AdminContentLivePreview
          kind="design"
          publicPath={defaults.publicPath}
          initial={{
            title: defaults.title,
            slug: defaults.slug,
            tags: defaults.tags,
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
              placeholder="Nom du design"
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
              placeholder="mon-design"
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Description courte
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              defaultValue={defaults.description}
              placeholder="Contexte ou intention du design…"
              className={adminInputClass}
            />
          </div>
          <div>
            <label htmlFor="tags" className={adminLabelClass}>
              Tags (virgules)
            </label>
            <input
              id="tags"
              name="tags"
              defaultValue={defaults.tags}
              placeholder="Affiche, Identité"
              className={adminInputClass}
            />
          </div>
        </div>,

        <div key="media" className="space-y-4">
          <AdminImageGalleryField variant="design" defaultLines={defaults.imageLines} />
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
          checks={DESIGN_REVIEW_CHECKS}
          hint="Tout est prêt ? Enregistrez pour mettre à jour la galerie Designs."
        />,
      ]}
    </AdminFormWizard>
  );
}
