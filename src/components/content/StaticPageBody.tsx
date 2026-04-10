type Props = { text: string };

/** Affiche le texte saisi en admin : paragraphes séparés par une ligne vide. */
export function StaticPageBody({ text }: Props) {
  const paragraphs = text.trim().split(/\n\n+/).filter(Boolean);
  if (paragraphs.length === 0) {
    return null;
  }
  return (
    <div className="space-y-4">
      {paragraphs.map((p, i) => (
        <p key={i} className="leading-relaxed text-slate-600 dark:text-slate-400">
          {p}
        </p>
      ))}
    </div>
  );
}
