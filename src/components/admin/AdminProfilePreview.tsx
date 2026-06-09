"use client";

import { PROFILE_STEPS } from "@/lib/admin/profile-steps";

type Props = {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
  email: string;
  linkedin: string;
  github: string;
  behance: string;
  dribbble: string;
  currentStep: number;
};

function SocialPill({ label, url }: { label: string; url: string }) {
  if (!url.trim()) return null;
  return <span className="admin-profile-preview-social">{label}</span>;
}

export function AdminProfilePreview({
  name,
  title,
  bio,
  photoUrl,
  email,
  linkedin,
  github,
  behance,
  dribbble,
  currentStep,
}: Props) {
  const displayName = name.trim() || "Votre nom";
  const displayTitle = title.trim() || "Titre / accroche";
  const displayBio = bio.trim() || "Votre bio apparaîtra ici.";
  const hasSocial = [linkedin, github, behance, dribbble].some((url) => url.trim());
  const onPhotoStep = currentStep === 1;

  return (
    <div className="admin-profile-preview">
      <div className="admin-profile-preview-top">
        <p className="admin-profile-preview-label">Aperçu live</p>
        <span className="admin-profile-preview-step">
          {PROFILE_STEPS[currentStep].label}
        </span>
      </div>

      <div className="admin-profile-preview-card">
        <div className={`admin-profile-preview-avatar-wrap${onPhotoStep ? " admin-profile-preview-avatar-wrap--focus" : ""}`}>
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="" className="admin-profile-preview-avatar" />
          ) : (
            <div className="admin-profile-preview-avatar admin-profile-preview-avatar--empty" aria-hidden>
              <svg className="h-9 w-9" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.25}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="admin-profile-preview-body">
          <p className="admin-profile-preview-name">{displayName}</p>
          <p className="admin-profile-preview-title">{displayTitle}</p>
          <p className="admin-profile-preview-bio">{displayBio}</p>

          {email.trim() ? <p className="admin-profile-preview-email">{email.trim()}</p> : null}

          {hasSocial ? (
            <div className="admin-profile-preview-socials">
              <SocialPill label="LinkedIn" url={linkedin} />
              <SocialPill label="GitHub" url={github} />
              <SocialPill label="Behance" url={behance} />
              <SocialPill label="Dribbble" url={dribbble} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
