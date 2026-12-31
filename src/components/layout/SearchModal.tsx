import { useMemo, useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, X, TrendingUp } from "lucide-react";
import { useCatalog } from "../../context/CatalogContext";
import { filterProductsByQuery } from "../../services/catalogService";
import { useDebouncedValue } from "../../hooks/useDebounce";
import { useModalA11y } from "../../hooks/useModalA11y";
import { formatBRL } from "../../utils/format";
import { withBasePath } from "../../utils/assetUrl";
import { categories } from "../../data/products";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = [
  "Fone Bluetooth",
  "Teclado mecânico",
  "Organizador de gaveta",
  "Garrafa térmica",
  "Luminária",
  "Mouse sem fio",
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { products } = useCatalog();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const debouncedQuery = useDebouncedValue(query, 150);

  useModalA11y(open, onClose, containerRef, { initialFocusRef: inputRef });

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(-1);
    }
  }, [open]);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return products.slice(0, 5);
    return filterProductsByQuery(products, debouncedQuery).slice(0, 6);
  }, [products, debouncedQuery]);

  if (!open) return null;

  function submitSearch(term: string) {
    const trimmed = term.trim();
    onClose();
    if (!trimmed) {
      navigate("/catalogo");
    } else {
      navigate(`/catalogo?q=${encodeURIComponent(trimmed)}`);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        const target = results[activeIndex];
        onClose();
        navigate(`/produto/${target.slug}`);
      } else {
        submitSearch(query);
      }
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-16 sm:pt-24">
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-xs animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Buscar produtos na Digitenda"
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-modal animate-pop-in"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Busque por fone, organizador, térmica, mochila..."
            aria-label="Termo de busca"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-modal-results"
            aria-autocomplete="list"
            className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="rounded-lg p-1.5 text-muted transition hover:bg-surface hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
          {!query.trim() ? (
            <div className="mb-5">
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted uppercase">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                Buscas frequentes
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-line bg-page px-3 py-1.5 text-xs font-medium text-ink transition hover:border-brand hover:text-brand"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <p className="mb-2 text-xs font-semibold text-muted">
            {query.trim()
              ? results.length > 0
                ? `${results.length} resultado(s) para "${query}"`
                : `Nenhum produto encontrado para "${query}"`
              : "Destaques da curadoria"}
          </p>

          <ul id="search-modal-results" role="listbox" className="divide-y divide-line">
            {results.map((product, index) => (
              <li key={product.id} role="option" aria-selected={activeIndex === index}>
                <Link
                  to={`/produto/${product.slug}`}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl p-2.5 transition ${
                    activeIndex === index ? "bg-brand-soft" : "hover:bg-surface"
                  }`}
                >
                  <img
                    src={withBasePath(product.images[0]?.src)}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-lg bg-surface object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-semibold text-ink">{product.name}</p>
                    <p className="nums mt-0.5 text-xs font-bold text-brand">
                      {formatBRL(product.price)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          {query.trim() && results.length > 0 ? (
            <button
              type="button"
              onClick={() => submitSearch(query)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Ver todos os resultados para "{query.trim()}"
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          {!query.trim() ? (
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-2 text-xs font-semibold text-muted">Departamentos</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/catalogo?categoria=${cat.id}`}
                    onClick={onClose}
                    className="rounded-lg bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-brand-soft hover:text-brand"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
