import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, ExternalLink, Store } from "lucide-react";
import type { Product } from "../../types";
import { getCategoryName } from "../../data/products";
import {
  formatBRL,
  getDiscountPercent,
  getInstallmentDisplay,
} from "../../utils/format";
import { buildProductActionUrl, isPartnerProduct } from "../../config/commerce";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useToast } from "../../context/ToastContext";
import { getDefaultVariantSelection } from "../../utils/format";
import { SmartImage } from "../ui/SmartImage";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { pushToast } = useToast();

  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const installmentLabel = getInstallmentDisplay(product, product.price);
  const favorited = isFavorite(product.id);
  const partner = isPartnerProduct(product.id);

  function handleAdd() {
    const defaultSelection = getDefaultVariantSelection(product);
    addItem(product, {
      variantSelection: defaultSelection,
      quantity: 1,
      openDrawer: false,
    });
    pushToast(`${product.name} adicionado ao carrinho.`, {
      action: { label: "Ver carrinho", onClick: openCart },
    });
  }

  function handleFavorite() {
    const nowFav = toggleFavorite(product.id);
    pushToast(
      nowFav
        ? "Salvo nos seus favoritos."
        : "Removido dos seus favoritos.",
      { tone: "info" },
    );
  }

  const actionUrl = partner ? buildProductActionUrl(product, { placement: "card" }) : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-200 hover:border-gray-300 hover:shadow-card-hover">
      <div className="relative">
        <Link
          to={`/produto/${product.slug}`}
          aria-label={`Ver detalhes de ${product.name}`}
          className="block focus-visible:outline-2 focus-visible:outline-brand"
        >
          <SmartImage
            src={product.images[0]?.src ?? ""}
            alt={product.images[0]?.alt ?? product.name}
            aspectClassName="aspect-square"
            loading={priority ? "eager" : "lazy"}
            fit="contain"
            className="[&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-3.5rem)] flex-wrap gap-1.5">
          {product.badges.includes("curadoria") ? (
            <span className="rounded-md border border-blue-100 bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-brand shadow-xs backdrop-blur">
              Curadoria
            </span>
          ) : null}
          {product.badges.includes("mais-vendido") ? (
            <span className="rounded-md bg-ink px-2 py-0.5 text-[11px] font-semibold text-white shadow-xs">
              Mais vendido
            </span>
          ) : null}
          {discount > 0 ? (
            <span className="nums rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-ink shadow-xs">
              -{discount}%
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={favorited ? `Remover ${product.name} dos favoritos` : `Adicionar ${product.name} aos favoritos`}
          aria-pressed={favorited}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border shadow-xs transition ${
            favorited
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-line bg-white/95 text-muted hover:text-ink"
          }`}
        >
          <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} aria-hidden="true" />
        </button>

        {partner ? (
          <div className="pointer-events-none absolute bottom-3 left-3">
            <span className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white/95 px-2 py-1 text-[11px] font-medium text-muted shadow-xs backdrop-blur">
              <Store className="h-3 w-3 text-brand" aria-hidden="true" />
              Parceiro · {product.partnerLabel ?? "Marketplace"}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span className="truncate font-medium">{getCategoryName(product.categoryId)}</span>
          <span className="nums inline-flex shrink-0 items-center gap-1 font-medium text-ink">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-muted">
              ({product.reviewCount.toLocaleString("pt-BR")})
            </span>
          </span>
        </div>

        <h3 className="mt-1.5 text-sm font-bold leading-snug text-ink sm:text-[15px]">
          <Link
            to={`/produto/${product.slug}`}
            className="line-clamp-2 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
          {product.shortDescription}
        </p>

        <div className="mt-4 pt-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="nums text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              {formatBRL(product.price)}
            </span>
            {product.compareAtPrice && discount > 0 ? (
              <span className="nums text-xs text-muted line-through">
                {formatBRL(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
          <p className="nums mt-0.5 text-xs font-medium text-muted">{installmentLabel}</p>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          {partner && actionUrl ? (
            <>
              <a
                href={actionUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover sm:text-sm"
              >
                Ver oferta no parceiro
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                to={`/produto/${product.slug}`}
                className="inline-flex w-full items-center justify-center rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-ink transition hover:bg-surface"
              >
                Ver detalhes
              </Link>
            </>
          ) : (
            <>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-3 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover sm:text-sm"
                  aria-label={`Adicionar ${product.name} ao carrinho`}
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Adicionar
                </button>
                <Link
                  to={`/produto/${product.slug}`}
                  className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-3 py-2.5 text-xs font-semibold text-ink transition hover:bg-surface sm:text-xs"
                >
                  Detalhes
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
