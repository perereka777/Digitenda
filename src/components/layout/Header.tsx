import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Percent,
  Sun,
  Moon,
} from "lucide-react";
import { Logo } from "../ui/Logo";
import { useCart } from "../../context/CartContext";
import { useTheme } from "../../context/ThemeContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useCatalog } from "../../context/CatalogContext";
import { useModalA11y } from "../../hooks/useModalA11y";
import { useDebouncedValue } from "../../hooks/useDebounce";
import { filterProductsByQuery } from "../../services/catalogService";
import { formatBRL } from "../../utils/format";
import { withBasePath } from "../../utils/assetUrl";
import { categories } from "../../data/products";
import { hasCartpandaCheckout } from "../../config/commerce";
import type { Product } from "../../types";

const NAV_LINKS = [
  { label: "Casa & Organização", href: "/catalogo?categoria=casa-organizacao" },
  { label: "Tech & Acessórios", href: "/catalogo?categoria=tech-acessorios" },
  { label: "Dia a Dia", href: "/catalogo?categoria=dia-a-dia" },
  { label: "Novidades", href: "/catalogo?novidades=1", kind: "new" },
  { label: "Ofertas", href: "/catalogo?ofertas=1", kind: "offer" },
];

export function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const { totalItems, openCart } = useCart();
  const { count: favoriteCount } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebouncedValue(query, 160);

  useModalA11y(isMobileMenuOpen, () => setIsMobileMenuOpen(false), mobileMenuRef);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAutocompleteOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenSearch();
      }
    }
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [onOpenSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setIsAutocompleteOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions: Product[] = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    return filterProductsByQuery(products, debouncedQuery).slice(0, 6);
  }, [products, debouncedQuery]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      const target = suggestions[activeIndex];
      setIsAutocompleteOpen(false);
      searchInputRef.current?.blur();
      navigate(`/produto/${target.slug}`);
      return;
    }
    const trimmed = query.trim();
    setIsAutocompleteOpen(false);
    searchInputRef.current?.blur();
    navigate(trimmed ? `/catalogo?q=${encodeURIComponent(trimmed)}` : "/catalogo");
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" && suggestions.length) {
      e.preventDefault();
      setIsAutocompleteOpen(true);
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp" && suggestions.length) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Escape") {
      setIsAutocompleteOpen(false);
      setActiveIndex(-1);
    }
  }

  function handleBrandClick() {
    navigate("/");
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-6">
          <div className="flex items-center gap-2 lg:gap-4">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <Link
              to="/"
              aria-label="DIGITENDA — Página inicial"
              onClick={handleBrandClick}
              className="rounded-lg"
            >
              <Logo size="md" />
            </Link>
          </div>

          {/* Busca desktop com autocomplete */}
          <div ref={searchWrapRef} className="relative hidden max-w-xl flex-1 md:block">
            <form onSubmit={handleSearchSubmit} role="search" className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(-1);
                  setIsAutocompleteOpen(true);
                }}
                onFocus={() => {
                  if (query.trim()) setIsAutocompleteOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="O que você procura hoje? Busque na curadoria..."
                aria-label="Buscar produtos"
                role="combobox"
                aria-expanded={isAutocompleteOpen && query.trim().length > 0}
                aria-controls="header-autocomplete-list"
                aria-autocomplete="list"
                className="h-11 w-full rounded-xl border border-line bg-page pr-24 pl-10 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1.5 inline-flex h-8 items-center justify-center rounded-lg bg-ink px-3 text-xs font-semibold text-white transition hover:bg-brand"
              >
                Buscar
              </button>
            </form>

            {isAutocompleteOpen && query.trim().length > 0 ? (
              <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-modal animate-fade-in">
                {suggestions.length > 0 ? (
                  <>
                    <p className="border-b border-line bg-page px-4 py-2 text-xs font-semibold text-muted">
                      Sugestões na curadoria
                    </p>
                    <ul id="header-autocomplete-list" role="listbox" className="divide-y divide-line">
                      {suggestions.map((product, idx) => {
                        const categoryLabel =
                          categories.find((c) => c.id === product.categoryId)?.shortName ?? "";
                        return (
                          <li
                            key={product.id}
                            role="option"
                            aria-selected={activeIndex === idx}
                          >
                            <Link
                              to={`/produto/${product.slug}`}
                              onClick={() => {
                                setIsAutocompleteOpen(false);
                                setQuery("");
                              }}
                              className={`flex items-center gap-3 px-4 py-2.5 transition ${
                                activeIndex === idx ? "bg-brand-soft" : "hover:bg-surface"
                              }`}
                            >
                              <img
                                src={withBasePath(product.images[0]?.src)}
                                alt=""
                                className="h-12 w-12 shrink-0 rounded-lg bg-surface object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="line-clamp-1 text-sm font-semibold text-ink">
                                  {product.name}
                                </p>
                                <p className="text-xs text-muted">{categoryLabel}</p>
                              </div>
                              <span className="nums text-sm font-bold text-brand">
                                {formatBRL(product.price)}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAutocompleteOpen(false);
                        navigate(`/catalogo?q=${encodeURIComponent(query.trim())}`);
                      }}
                      className="flex w-full items-center justify-between bg-page px-4 py-3 text-left text-xs font-bold text-brand transition hover:bg-brand-soft"
                    >
                      Ver todos os resultados para "{query.trim()}"
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <div className="p-5 text-center">
                    <p className="text-sm font-semibold text-ink">
                      Nenhum item encontrado para "{query.trim()}"
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Tente termos como "fone", "gaveta", "inox" ou navegue pelas categorias.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAutocompleteOpen(false);
                        navigate("/catalogo");
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover"
                    >
                      Explorar catálogo completo
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Ações à direita */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              data-testid="theme-toggle"
              aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Modo claro" : "Modo escuro"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition hover:bg-surface sm:h-11 sm:w-11"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Abrir busca"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition hover:bg-surface md:hidden"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              to="/favoritos"
              aria-label={`Favoritos (${favoriteCount} itens)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink transition hover:bg-surface sm:h-11 sm:w-11"
            >
              <Heart className="h-5 w-5" aria-hidden="true" />
              {favoriteCount > 0 ? (
                <span className="nums absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold text-white">
                  {favoriteCount > 99 ? "99+" : favoriteCount}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir carrinho (${totalItems} ${totalItems === 1 ? "item" : "itens"})`}
              className="relative flex h-10 items-center gap-2 rounded-xl bg-brand px-3 text-white transition hover:bg-brand-hover sm:h-11 sm:px-4"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              <span className="hidden text-xs font-bold sm:inline">Carrinho</span>
              <span
                data-testid="cart-count"
                className="nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-extrabold text-brand"
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Navegação por categorias desktop */}
        <nav aria-label="Categorias" className="hidden h-11 items-center justify-between lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold transition ${
                    item.kind === "offer"
                      ? "text-amber-700 hover:text-amber-800"
                      : item.kind === "new"
                        ? "text-brand hover:text-brand-hover"
                        : "text-ink hover:text-brand"
                  }`}
                >
                  {item.kind === "offer" ? (
                    <Percent className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : item.kind === "new" ? (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : null}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5 text-xs font-medium text-muted">
            <Link to="/sobre" className="transition hover:text-brand">
              Sobre a Digitenda
            </Link>
            <Link to="/ajuda" className="transition hover:text-brand">
              Central de Ajuda
            </Link>
          </div>
        </nav>
      </div>

      {/* Drawer do menu mobile */}
      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="relative flex h-full w-[86%] max-w-sm flex-col bg-white shadow-drawer animate-fade-in"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo size="sm" onClick={handleBrandClick} />
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu mobile" className="flex-1 overflow-y-auto px-5 py-5">
              <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">
                Categorias
              </p>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/catalogo?categoria=${cat.id}`}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-ink transition hover:bg-surface"
                    >
                      {cat.name}
                      <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="my-4 border-t border-line" />

              <ul className="space-y-1">
                <li>
                  <Link
                    to="/catalogo?novidades=1"
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-brand hover:bg-brand-soft"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Novidades
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalogo?ofertas=1"
                    className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-amber-700 hover:bg-amber-50"
                  >
                    <Percent className="h-4 w-4" aria-hidden="true" />
                    Ofertas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalogo"
                    className="block rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface"
                  >
                    Ver catálogo completo
                  </Link>
                </li>
                <li>
                  <Link
                    to="/favoritos"
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-ink hover:bg-surface"
                  >
                    Meus favoritos
                    <span className="nums text-xs text-muted">{favoriteCount}</span>
                  </Link>
                </li>
              </ul>

              <div className="my-4 border-t border-line" />
              <button
                type="button"
                onClick={toggleTheme}
                aria-pressed={theme === "dark"}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-ink transition hover:bg-surface"
              >
                <span className="inline-flex items-center gap-2">
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                  {theme === "dark" ? "Modo claro" : "Modo escuro"}
                </span>
                <span className="text-xs font-medium text-muted">
                  {theme === "dark" ? "Ativar" : "Ativar"}
                </span>
              </button>

              <div className="my-4 border-t border-line" />
              <p className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">
                Institucional e suporte
              </p>
              <ul className="space-y-1 text-sm text-muted">
                <li>
                  <Link to="/sobre" className="block rounded-lg px-3 py-2 hover:bg-surface hover:text-ink">
                    Sobre a Digitenda
                  </Link>
                </li>
                <li>
                  <Link to="/ajuda" className="block rounded-lg px-3 py-2 hover:bg-surface hover:text-ink">
                    Central de Ajuda (FAQ)
                  </Link>
                </li>
                <li>
                  <Link to="/trocas-e-devolucoes" className="block rounded-lg px-3 py-2 hover:bg-surface hover:text-ink">
                    Trocas e Devoluções
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="border-t border-line bg-page p-5">
              <p className="text-xs leading-relaxed text-muted">
                {hasCartpanda
                  ? "Curadoria Digitenda · Checkout processado via Cartpanda e parceiros identificados."
                  : "Curadoria Digitenda · Ofertas finalizadas diretamente no marketplace parceiro identificado."}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
