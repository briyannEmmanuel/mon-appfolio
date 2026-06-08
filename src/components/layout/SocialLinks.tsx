import type { Profile } from "@prisma/client";

const label = {
  linkedin: "LinkedIn",
  github: "GitHub",
  behance: "Behance",
  dribbble: "Dribbble",
} as const;

type Props = {
  profile: Profile | null;
  className?: string;
  linkClassName?: string;
};

const defaultLinkClassName =
  "text-sm font-medium text-zinc-700 underline-offset-4 hover:text-zinc-900 hover:underline";

export function SocialLinks({ profile, className, linkClassName = defaultLinkClassName }: Props) {
  if (!profile) return null;

  const items = (Object.keys(label) as (keyof typeof label)[])
    .map((key) => ({ key, url: profile[key] }))
    .filter((item): item is { key: keyof typeof label; url: string } => Boolean(item.url?.trim()));

  if (items.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-4 ${className ?? ""}`}>
      {items.map(({ key, url }) => (
        <li key={key}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            {label[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
