import type { ReactNode } from "react";

type Props = {
  index: string;
  children: ReactNode;
  className?: string;
};

/** Numéro de section + contenu : lisible sur mobile et desktop. */
export function HomeSectionFrame({ index, children, className = "" }: Props) {
  return (
    <div className={`mx-auto max-w-7xl px-6 ${className}`}>
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
        <div className="flex items-start gap-5 lg:w-28 lg:flex-shrink-0 lg:flex-col lg:items-end">
          <span
            className="text-5xl font-black tabular-nums leading-none tracking-tighter text-slate-200 dark:text-slate-800 lg:text-7xl lg:sticky lg:top-32"
            aria-hidden
          >
            {index}
          </span>
          <span
            className="mt-2 hidden h-24 w-px shrink-0 bg-gradient-to-b from-sky-500/60 to-transparent lg:block"
            aria-hidden
          />
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
