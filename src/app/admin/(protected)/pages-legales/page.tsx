import type { Metadata } from "next";
import Link from "next/link";
import { AdminLegalPageForm } from "@/components/admin/AdminLegalPageForm";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { listStaticPagesAdmin } from "@/lib/db/queries/admin";
import { LEGAL_PAGE_OPTIONS, normalizeLegalPageSlug } from "@/lib/admin/legal-pages";

export const metadata: Metadata = {
  title: "Pages légales (admin)",
};

type Props = { searchParams: Promise<{ page?: string }> };

export default async function AdminLegalPagesPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const activeSlug = normalizeLegalPageSlug(pageParam);
  const pages = await listStaticPagesAdmin();
  const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

  return (
    <div>
      <AdminPageHeader description="Éditez le contenu bilingue affiché sur vos pages légales publiques." />

      <div className="mt-6 space-y-6">
        <nav className="admin-legal-nav" aria-label="Pages légales">
          {LEGAL_PAGE_OPTIONS.map((option) => {
            const row = bySlug[option.slug];
            const frFilled = (row?.bodyFr ?? "").trim().length > 0;
            const enFilled = (row?.bodyEn ?? "").trim().length > 0;
            const isActive = option.slug === activeSlug;

            return (
              <Link
                key={option.slug}
                href={`/admin/pages-legales?page=${option.slug}`}
                className={`admin-legal-nav-item${isActive ? " admin-legal-nav-item--active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="admin-legal-nav-label">{option.label}</span>
                <span className="admin-legal-nav-path">{option.publicPath}</span>
                <span className="admin-legal-nav-badges">
                  <span className={`admin-legal-nav-badge${frFilled ? " admin-legal-nav-badge--filled" : ""}`}>FR</span>
                  <span className={`admin-legal-nav-badge${enFilled ? " admin-legal-nav-badge--filled" : ""}`}>EN</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <section className="admin-glass-card overflow-hidden">
          <AdminLegalPageForm slug={activeSlug} row={bySlug[activeSlug] ?? null} />
        </section>
      </div>
    </div>
  );
}
