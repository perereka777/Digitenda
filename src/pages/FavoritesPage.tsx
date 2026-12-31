import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useCatalog } from "../context/CatalogContext";
import { useFavorites } from "../context/FavoritesContext";
import { ProductCard } from "../components/catalog/ProductCard";
import { EmptyState } from "../components/ui/EmptyState";
import { SkeletonCard } from "../components/ui/SkeletonCard";
import { usePageMeta } from "../hooks/usePageMeta";

export function FavoritesPage() {
  const { products, status } = useCatalog();
  const { favoriteIds, clearFavorites } = useFavorites();
  usePageMeta("Meus favoritos");

  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-brand uppercase">Lista pessoal</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Meus favoritos
          </h1>
          <p className="mt-2 text-sm text-muted">
            Guarde aqui os itens da curadoria que você quer comparar com calma. A lista fica salva neste dispositivo.
          </p>
        </div>
        {favoriteProducts.length > 0 ? (
          <div className="flex items-center gap-4">
            <span className="nums text-sm font-semibold text-muted">
              {favoriteProducts.length} {favoriteProducts.length === 1 ? "item salvo" : "itens salvos"}
            </span>
            <button
              type="button"
              onClick={clearFavorites}
              className="rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface"
            >
              Limpar lista
            </button>
          </div>
        ) : null}
      </div>

      {status === "loading" ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : favoriteProducts.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-7 w-7" aria-hidden="true" />}
          title="Sua lista de favoritos está vazia"
          description="Toque no coração de qualquer produto do catálogo para guardá-lo aqui e encontrar depois com facilidade."
          actionLabel="Explorar catálogo"
          actionHref="/catalogo"
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link to="/catalogo" className="text-sm font-semibold text-brand hover:underline">
          Continuar explorando a curadoria
        </Link>
      </div>
    </div>
  );
}
