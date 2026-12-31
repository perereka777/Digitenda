import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Info } from "lucide-react";
import { siteConfig } from "../../config/site";

interface InstitutionalPageProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  updatedAt?: string;
  children: ReactNode;
}

export function InstitutionalPage({
  eyebrow = "Institucional",
  title,
  subtitle,
  updatedAt = "Versão-base para pré-lançamento",
  children,
}: InstitutionalPageProps) {
  return (
    <div className="bg-white">
      <div className="border-b border-line bg-page">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-muted">
            <Link to="/" className="hover:text-brand">Início</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-ink">{eyebrow}</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{subtitle}</p>
          <p className="mt-3 text-xs text-muted">Atualização: {updatedAt}</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs leading-relaxed text-amber-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p>
            <strong>Texto-base para revisão jurídica antes do lançamento.</strong>{" "}
            {siteConfig.legalReviewNotice} Dados de contato e registro societário são editáveis em{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 text-[11px]">src/config/site.ts</code>.
          </p>
        </div>

        <article className="prose-institutional space-y-8 text-sm leading-relaxed text-ink sm:text-[15px]">
          {children}
        </article>
      </div>
    </div>
  );
}
