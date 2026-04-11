type Props = { text: string };

/** Affiche le texte saisi en admin : paragraphes séparés par une ligne vide. */
export function StaticPageBody({ text }: Props) {
  const paragraphs = text.trim().split(/\n\n+/).filter(Boolean);
  if (paragraphs.length === 0) {
    return null;
  }
  return (
    <div className="internal-panel space-y-5 p-6 md:p-8">
      {paragraphs.map((p, i) => (
        <p key={i} className="leading-relaxed text-slate-700">
          {p}
        </p>
      ))}
    </div>
  );
}
