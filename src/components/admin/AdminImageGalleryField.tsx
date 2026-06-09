"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { TrashIcon } from "@/components/admin/adminIcons";
import { AdminCopyLinkButton } from "@/components/admin/AdminCopyLinkButton";
import { AdminUploader } from "@/components/admin/AdminUploader";
import { useAdminFormWizardOptional } from "@/components/admin/admin-form-wizard-context";
import {
  newGalleryImage,
  parseImageLines,
  serializeImageLines,
  type GalleryImage,
} from "@/lib/admin/image-lines";
import { adminInputClass, adminLabelClass } from "@/lib/admin/ui-classes";

type Props = {
  name?: string;
  variant: "project" | "design";
  defaultLines?: string;
};

function notifyForm(form: HTMLFormElement | null) {
  if (!form) return;
  form.dispatchEvent(new Event("input", { bubbles: true }));
  form.dispatchEvent(new Event("change", { bubbles: true }));
}

export function AdminImageGalleryField({ name = "imageLines", variant, defaultLines = "" }: Props) {
  const wizard = useAdminFormWizardOptional();
  const [images, setImages] = useState<GalleryImage[]>(() => parseImageLines(defaultLines, variant));

  const serialized = useMemo(() => serializeImageLines(images, variant), [images, variant]);
  const label = variant === "project" ? "projet" : "design";

  useEffect(() => {
    const form = wizard?.formId
      ? (document.getElementById(wizard.formId) as HTMLFormElement | null)
      : null;
    notifyForm(form);
  }, [serialized, wizard?.formId]);

  function updateImage(id: string, patch: Partial<GalleryImage>) {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, ...patch } : img)));
  }

  function removeImage(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  function addImage(url: string, originalName: string) {
    setImages((prev) => [...prev, newGalleryImage(url, originalName)]);
  }

  return (
    <div className="admin-gallery-field">
      <input type="hidden" name={name} value={serialized} readOnly />

      <div className="admin-gallery-upload-panel">
        <div className="admin-gallery-upload-head">
          <h3 className="admin-gallery-upload-title">Upload direct</h3>
          <p className="admin-gallery-upload-desc">
            Ajoutez vos images ici, sans passer par la page Médias. Elles sont enregistrées dans la
            bibliothèque et rattachées à ce {label}.
          </p>
        </div>
        <AdminUploader
          kind="image"
          label="Uploader des images"
          multiple
          onUploaded={({ url, originalName }) => addImage(url, originalName)}
        />
        <p className="admin-profile-step-hint">
          Vous pouvez aussi gérer tous vos fichiers dans{" "}
          <Link href="/admin/medias" className="admin-gallery-medias-link">
            Médias
          </Link>
          .
        </p>
      </div>

      {images.length === 0 ? (
        <p className="admin-gallery-empty">Aucune image pour l&apos;instant — uploadez ci-dessus.</p>
      ) : (
        <ul className="admin-gallery-list">
          {images.map((image, index) => (
            <li key={image.id} className="admin-gallery-item">
              <div className="admin-gallery-item-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.url} alt="" className="admin-gallery-item-img" />
                <span className="admin-gallery-item-order">{index + 1}</span>
              </div>

              <div className="admin-gallery-item-fields">
                <p className="admin-gallery-item-url" title={image.url}>
                  {image.url}
                </p>
                <div>
                  <label htmlFor={`${image.id}-alt`} className={adminLabelClass}>
                    Texte alternatif
                  </label>
                  <input
                    id={`${image.id}-alt`}
                    value={image.alt}
                    onChange={(e) => updateImage(image.id, { alt: e.target.value })}
                    placeholder="Description de l'image"
                    className={adminInputClass}
                  />
                </div>
                {variant === "design" ? (
                  <div>
                    <label htmlFor={`${image.id}-caption`} className={adminLabelClass}>
                      Légende
                    </label>
                    <input
                      id={`${image.id}-caption`}
                      value={image.caption}
                      onChange={(e) => updateImage(image.id, { caption: e.target.value })}
                      placeholder="Légende affichée sous l'image"
                      className={adminInputClass}
                    />
                  </div>
                ) : null}
              </div>

              <div className="admin-gallery-item-actions">
                <AdminCopyLinkButton url={image.url} />
                <button
                  type="button"
                  className="admin-list-action admin-list-action--danger"
                  aria-label="Supprimer l'image"
                  title="Supprimer"
                  onClick={() => removeImage(image.id)}
                >
                  <TrashIcon />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="admin-profile-step-hint">
        {variant === "design"
          ? "Les images sont enregistrées dans l'ordre affiché."
          : "L'ordre définit la galerie affichée sur la fiche projet."}
      </p>
    </div>
  );
}
