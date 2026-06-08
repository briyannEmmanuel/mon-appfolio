import type { ReactNode } from "react";

type Props = {
  title: string;
  intro?: string;
  children: ReactNode;
  /** Largeur du bloc (défaut : même grille que l’accueil). */
  maxWidthClass?: string;
  className?: string;
};

/** Conteneur de page aligné sur la grille publique (sky, slate). */
export function PublicPageShell({
  title,
  intro,
  children,
  maxWidthClass = "max-w-7xl",
  className = "",
}: Props) {
  return (
    <div className={`relative mx-auto w-full ${maxWidthClass} px-6 py-16 md:py-20 ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-8 right-8 h-28 w-28 rounded-full bg-sky-200/30 blur-3xl"
      />
      <h1 className="sr-only">{title}</h1>
      {intro ? (
        <p className="mb-12 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</p>
      ) : null}
      {children}
    </div>
  );
}
