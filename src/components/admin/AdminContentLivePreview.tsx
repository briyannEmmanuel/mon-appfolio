"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdminFormWizardOptional } from "@/components/admin/admin-form-wizard-context";

type ProjectPreview = {
  title: string;
  slug: string;
  category: string;
  published: boolean;
  imageUrl: string | null;
};

type DesignPreview = {
  title: string;
  slug: string;
  tags: string;
  published: boolean;
  imageUrl: string | null;
};

type Props =
  | {
      kind: "project";
      publicPath?: string | null;
      initial?: Partial<ProjectPreview>;
    }
  | {
      kind: "design";
      publicPath?: string | null;
      initial?: Partial<DesignPreview>;
    };

function firstImageUrl(imageLines: string) {
  const line = imageLines
    .split("\n")
    .map((l) => l.trim())
    .find(Boolean);
  if (!line) return null;
  return line.split("|")[0]?.trim() || null;
}

function readProjectPreview(form: HTMLFormElement): ProjectPreview {
  const fd = new FormData(form);
  const title = String(fd.get("title") ?? "").trim();
  const slug = String(fd.get("slug") ?? "").trim();
  const imageLines = String(fd.get("imageLines") ?? "");
  return {
    title,
    slug,
    category: String(fd.get("category") ?? "").trim(),
    published: fd.get("published") === "on",
    imageUrl: firstImageUrl(imageLines),
  };
}

function readDesignPreview(form: HTMLFormElement): DesignPreview {
  const fd = new FormData(form);
  const title = String(fd.get("title") ?? "").trim();
  const slug = String(fd.get("slug") ?? "").trim();
  const imageLines = String(fd.get("imageLines") ?? "");
  return {
    title,
    slug,
    tags: String(fd.get("tags") ?? "").trim(),
    published: fd.get("published") === "on",
    imageUrl: firstImageUrl(imageLines),
  };
}

export function AdminContentLivePreview(props: Props) {
  const wizard = useAdminFormWizardOptional();
  const formId = wizard?.formId ?? "admin-content-form";

  const [project, setProject] = useState<ProjectPreview>({
    title: props.kind === "project" ? (props.initial?.title ?? "") : "",
    slug: props.kind === "project" ? (props.initial?.slug ?? "") : "",
    category: props.kind === "project" ? (props.initial?.category ?? "") : "",
    published: props.kind === "project" ? (props.initial?.published ?? true) : true,
    imageUrl: props.kind === "project" ? (props.initial?.imageUrl ?? null) : null,
  });

  const [design, setDesign] = useState<DesignPreview>({
    title: props.kind === "design" ? (props.initial?.title ?? "") : "",
    slug: props.kind === "design" ? (props.initial?.slug ?? "") : "",
    tags: props.kind === "design" ? (props.initial?.tags ?? "") : "",
    published: props.kind === "design" ? (props.initial?.published ?? true) : true,
    imageUrl: props.kind === "design" ? (props.initial?.imageUrl ?? null) : null,
  });

  useEffect(() => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (!form) return;

    const sync = () => {
      if (props.kind === "project") setProject(readProjectPreview(form));
      else setDesign(readDesignPreview(form));
    };

    sync();
    form.addEventListener("input", sync);
    form.addEventListener("change", sync);
    return () => {
      form.removeEventListener("input", sync);
      form.removeEventListener("change", sync);
    };
  }, [formId, props.kind]);

  const stepLabel =
    wizard && props.kind === "project"
      ? ["Informations", "Technique", "Liens", "Médias", "Validation"][wizard.currentStep]
      : wizard && props.kind === "design"
        ? ["Informations", "Médias", "Validation"][wizard.currentStep]
        : "Aperçu";

  const data = props.kind === "project" ? project : design;
  const pathPrefix = props.kind === "project" ? "projets" : "designs";
  const displayTitle = data.title || (props.kind === "project" ? "Nouveau projet" : "Nouveau design");
  const displaySlug = data.slug || "…";
  const publicHref = props.publicPath ?? (data.slug ? `/${pathPrefix}/${data.slug}` : null);

  return (
    <div className="admin-content-preview">
      <div className="admin-profile-preview-top">
        <p className="admin-profile-preview-label">Aperçu live</p>
        <span className="admin-profile-preview-step">{stepLabel}</span>
      </div>

      <div className="admin-content-preview-card">
        <div className="admin-content-preview-media">
          {data.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.imageUrl} alt="" className="admin-content-preview-img" />
          ) : (
            <div className="admin-content-preview-media-empty">
              <span>Aucune image</span>
            </div>
          )}
        </div>

        <div className="admin-content-preview-body">
          <p className="admin-content-preview-title">{displayTitle}</p>
          <p className="admin-content-preview-slug">
            /{pathPrefix}/{displaySlug}
          </p>
          {props.kind === "project" && project.category ? (
            <span className="admin-content-preview-chip">{project.category}</span>
          ) : null}
          {props.kind === "design" && design.tags ? (
            <p className="admin-content-preview-tags">{design.tags}</p>
          ) : null}
          <p className={`admin-content-preview-status${data.published ? " admin-content-preview-status--published" : ""}`}>
            {data.published ? "Publié" : "Brouillon"}
          </p>
        </div>
      </div>

      {publicHref ? (
        <Link href={publicHref} target="_blank" rel="noopener noreferrer" className="admin-profile-site-link">
          <span>Voir sur le site</span>
          <span aria-hidden>↗</span>
        </Link>
      ) : null}
    </div>
  );
}
