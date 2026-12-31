import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PackageSearch, ArrowRight } from "lucide-react";
import { categories } from "../../data/products";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  icon?: ReactNode;
  showCategoryShortcuts?: boolean;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  icon,
  showCategoryShortcuts = true,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
        {icon ?? <PackageSearch className="h-7 w-7" aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{description}</p>

      {actionLabel && (onAction || actionHref) ? (
        onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <Link
            to={actionHref ?? "/catalogo"}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            {actionLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )
      ) : null}

      {showCategoryShortcuts ? (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          <span className="w-full text-xs text-muted sm:w-auto sm:mr-1">Ou explore por categoria:</span>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogo?categoria=${cat.id}`}
              className="rounded-full border border-line bg-page px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
