import type { ReactNode } from "react";

type Props = {
  /** Petit libellé au-dessus du titre (style maquette). */
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  /** Largeur du bloc (défaut : même grille que l’accueil). */
  maxWidthClass?: string;
  className?: string;
};

/** En-tête + conteneur alignés sur la page d’accueil (sky, slate). */
export function PublicPageShell({
  eyebrow,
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
      <header className="mb-12 border-b border-slate-200/70 pb-8">
        {eyebrow ? (
          <p className="text-sm font-semibold tracking-wider text-sky-600 uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</p>
        ) : null}
      </header>
      {children}
    </div>
  );
}
