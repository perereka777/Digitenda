import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  X,
  ChevronRight,
  AlertCircle,
  Search,
} from "lucide-react";
import { useCatalog } from "../context/CatalogContext";
import { ProductCard } from "../components/catalog/ProductCard";
import { SkeletonCard } from "../components/ui/SkeletonCard";
import { EmptyState } from "../components/ui/EmptyState";
import { categories, getCategoryName } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { applyCatalogFilters, SORT_OPTIONS, isSortOption } from "../utils/catalogFilters";
import type { CategoryId, SortOption } from "../types";
import { formatBRL } from "../utils/format";

const PRICE_LIMITS = [100, 150, 250, 350];

export function CatalogPage() {
  const { products, status, errorMessage, retry } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get("q") ?? "");

  const rawCategory = searchParams.get("categoria") ?? "";
  const validCategory: CategoryId | "" = categories.some((c) => c.id === rawCategory)
    ? (rawCategory as CategoryId)
    : "";

  const rawSort = searchParams.get("ordem");
  const sort: SortOption = isSortOption(rawSort) ? rawSort : "relevancia";
  const query = searchParams.get("q") ?? "";

  useEffect(() => {
    setSearchInput(query);
  }, [query]);
  const onlyNew = searchParams.get("novidades") === "1";
  const onlyOffers = searchParams.get("ofertas") === "1";
  const maxPriceParam = Number(searchParams.get("precoMax"));
  const maxPrice =
    searchParams.get("precoMax") && Number.isFinite(maxPriceParam) && maxPriceParam > 0
      ? maxPriceParam
      : null;

  // Estado local para feedback imediato de radio/checkbox/select; o router v7 aplica navegação em transition.
  // Sincronizado de volta a partir da URL em recargas, links diretos e voltar/avançar do navegador.
  const [filterUi, setFilterUi] = useState(() => ({
    category: validCategory,
    maxPrice,
    sort,
    onlyNew,
    onlyOffers,
  }));

  useEffect(() => {
    setFilterUi({ category: validCategory, maxPrice, sort, onlyNew, onlyOffers });
  }, [validCategory, maxPrice, sort, onlyNew, onlyOffers]);

  usePageMeta(
    validCategory
      ? `${getCategoryName(validCategory)}`
      : query
        ? `Busca: ${query}`
        : onlyOffers
          ? "Ofertas selecionadas"
          : onlyNew
            ? "Novidades da curadoria"
            : "Catálogo da curadoria",
  );

  const filtered = useMemo(
    () =>
      applyCatalogFilters(products, {
        categoryId: filterUi.category,
        query,
        maxPrice: filterUi.maxPrice,
        sort: filterUi.sort,
        onlyNew: filterUi.onlyNew,
        onlyOffers: filterUi.onlyOffers,
      }),
    [products, filterUi, query],
  );

  function updateParam(key: string, value: string | null) {
    setFilterUi((prev) => ({
      ...prev,
      ...(key === "categoria" ? { category: (value as CategoryId | null) ?? "" } : {}),
      ...(key === "precoMax" ? { maxPrice: value ? Number(value) : null } : {}),
      ...(key === "ordem" ? { sort: value && isSortOption(value) ? value : "relevancia" } : {}),
      ...(key === "novidades" ? { onlyNew: value === "1" } : {}),
      ...(key === "ofertas" ? { onlyOffers: value === "1" } : {}),
    }));

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === null || value === "") {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: false },
    );
  }

  function clearAllFilters() {
    setSearchInput("");
    setFilterUi({
      category: "",
      maxPrice: null,
      sort: "relevancia",
      onlyNew: false,
      onlyOffers: false,
    });
    setSearchParams({}, { replace: false });
  }

  const hasActiveFilters =
    Boolean(filterUi.category) ||
    Boolean(query) ||
    filterUi.onlyNew ||
    filterUi.onlyOffers ||
    filterUi.maxPrice !== null ||
    filterUi.sort !== "relevancia";

  const pageTitle = validCategory
    ? getCategoryName(validCategory)
    : query
      ? `Resultados para "${query}"`
      : onlyOffers
        ? "Ofertas da curadoria"
        : onlyNew
          ? "Novidades selecionadas"
          : "Catálogo completo";

  const pageDescription = validCategory
    ? categories.find((c) => c.id === validCategory)?.description
    : "Navegue por toda a seleção Digitenda com filtros por categoria, faixa de preço, novidades e ofertas.";

  function handleSearchForm(e: React.FormEvent) {
    e.preventDefault();
    updateParam("q", searchInput.trim() || null);
  }

  const filtersContent = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink">Filtrar curadoria</h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-semibold text-brand hover:underline"
          >
            Limpar tudo
          </button>
        ) : null}
      </div>

      <fieldset>
        <legend className="mb-3 text-xs font-bold tracking-wide text-ink uppercase">Categoria</legend>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
            <input
              type="radio"
              name="catalog-category"
              checked={!filterUi.category}
              onChange={() => updateParam("categoria", null)}
              className="h-4 w-4 accent-brand"
            />
            <span>Todas as categorias</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input
                type="radio"
                name="catalog-category"
                checked={filterUi.category === cat.id}
                onChange={() => updateParam("categoria", cat.id)}
                className="h-4 w-4 accent-brand"
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-5">
        <legend className="mb-3 text-xs font-bold tracking-wide text-ink uppercase">Faixa de preço</legend>
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
            <input
              type="radio"
              name="price-limit"
              checked={filterUi.maxPrice === null}
              onChange={() => updateParam("precoMax", null)}
              className="h-4 w-4 accent-brand"
            />
            Qualquer preço
          </label>
          {PRICE_LIMITS.map((limit) => (
            <label key={limit} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <input
                type="radio"
                name="price-limit"
                checked={filterUi.maxPrice === limit}
                onChange={() => updateParam("precoMax", String(limit))}
                className="h-4 w-4 accent-brand"
              />
              Até <span className="nums">{formatBRL(limit)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-2.5 border-t border-line pt-5">
        <legend className="mb-3 text-xs font-bold tracking-wide text-ink uppercase">Destaques</legend>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input
            type="checkbox"
            checked={filterUi.onlyNew}
            onChange={(e) => updateParam("novidades", e.target.checked ? "1" : null)}
            className="h-4 w-4 rounded accent-brand"
          />
          Somente novidades
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
          <input
            type="checkbox"
            checked={filterUi.onlyOffers}
            onChange={(e) => updateParam("ofertas", e.target.checked ? "1" : null)}
            className="h-4 w-4 rounded accent-brand"
          />
          Somente com desconto
        </label>
      </fieldset>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-muted">
        <Link to="/" className="hover:text-brand">Início</Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        {validCategory ? (
          <>
            <Link to="/catalogo" className="hover:text-brand">Catálogo</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-ink">{getCategoryName(validCategory)}</span>
          </>
        ) : (
          <span className="font-semibold text-ink">Catálogo</span>
        )}
      </nav>

      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{pageTitle}</h1>
          {pageDescription ? (
            <p className="mt-2 max-w-2xl text-sm text-muted">{pageDescription}</p>
          ) : null}
        </div>

        <form onSubmit={handleSearchForm} className="flex w-full max-w-md gap-2" role="search">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => {
                const v = e.target.value;
                setSearchInput(v);
                if (!v.trim() && query) updateParam("q", null);
              }}
              placeholder="Filtrar por palavra-chave..."
              aria-label="Filtrar produtos por palavra-chave"
              className="h-11 w-full rounded-xl border border-line bg-white pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 shrink-0 rounded-xl bg-ink px-4 text-xs font-bold text-white transition hover:bg-brand"
          >
            Buscar
          </button>
        </form>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Sidebar desktop */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-32 rounded-2xl border border-line bg-white p-5">
            {filtersContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {/* Barra superior de ordenação + filtros mobile */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                aria-expanded={mobileFiltersOpen}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-page px-3 py-2 text-xs font-bold text-ink transition hover:border-brand lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filtros
                {hasActiveFilters ? (
                  <span className="rounded-full bg-brand px-1.5 text-[10px] text-white">•</span>
                ) : null}
              </button>
              <p className="text-xs font-medium text-muted sm:text-sm" aria-live="polite">
                {status === "success" ? (
                  <>
                    <strong className="nums font-bold text-ink">{filtered.length}</strong>{" "}
                    {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
                  </>
                ) : (
                  "Carregando catálogo..."
                )}
              </p>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-muted">
              Ordenar por
              <select
                value={filterUi.sort}
                onChange={(e) =>
                  updateParam("ordem", e.target.value === "relevancia" ? null : e.target.value)
                }
                aria-label="Ordenar produtos"
                className="h-9 rounded-lg border border-line bg-page px-2.5 text-xs font-semibold text-ink focus:border-brand focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {mobileFiltersOpen ? (
            <div className="mb-6 rounded-2xl border border-line bg-white p-5 lg:hidden">
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Recolher filtros
                </button>
              </div>
              {filtersContent}
            </div>
          ) : null}

          {hasActiveFilters ? (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {validCategory ? (
                <button
                  type="button"
                  onClick={() => updateParam("categoria", null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blue-100"
                >
                  {getCategoryName(validCategory)}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    updateParam("q", null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blue-100"
                >
                  Busca: &quot;{query}&quot;
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {onlyNew ? (
                <button
                  type="button"
                  onClick={() => updateParam("novidades", null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blue-100"
                >
                  Novidades
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {onlyOffers ? (
                <button
                  type="button"
                  onClick={() => updateParam("ofertas", null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-200"
                >
                  Ofertas
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
              {maxPrice !== null ? (
                <button
                  type="button"
                  onClick={() => updateParam("precoMax", null)}
                  className="nums inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand hover:bg-blue-100"
                >
                  Até {formatBRL(maxPrice)}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}

          {status === "loading" ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : status === "error" ? (
            <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-rose-500" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold text-ink">
                Não conseguimos carregar os produtos agora
              </h2>
              <p className="mt-2 text-sm text-muted">{errorMessage}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-6 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-hover"
              >
                Tentar novamente
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="Nenhum produto atende a esses filtros"
              description="Ajuste a faixa de preço, remova algum filtro ou experimente outro termo de busca para ver mais opções da curadoria."
              actionLabel="Limpar todos os filtros"
              onAction={clearAllFilters}
            />
          ) : (
            <div
              data-testid="catalog-grid"
              className="grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-3"
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
