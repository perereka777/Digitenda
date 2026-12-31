import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RefreshCcw,
  Star,
  Check,
  Minus,
  Plus,
  ExternalLink,
  Store,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { useCatalog } from "../context/CatalogContext";
import { useCart, MAX_QTY_PER_LINE } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { useToast } from "../context/ToastContext";
import {
  formatBRL,
  getDefaultVariantSelection,
  getDiscountPercent,
  getEffectiveUnitPrice,
  getInstallmentDisplay,
} from "../utils/format";
import { buildProductActionUrl, getProductCommerce } from "../config/commerce";
import { getCategoryName } from "../data/products";
import { SmartImage } from "../components/ui/SmartImage";
import { ProductCard } from "../components/catalog/ProductCard";
import { EmptyState } from "../components/ui/EmptyState";
import { usePageMeta } from "../hooks/usePageMeta";
import { withBasePath } from "../utils/assetUrl";
import type { VariantSelection } from "../types";

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, status, getBySlug, retry, errorMessage } = useCatalog();
  const { addItem, openCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { pushToast } = useToast();

  const product = slug ? getBySlug(slug) : undefined;

  const [selection, setSelection] = useState<VariantSelection>({});
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelection(getDefaultVariantSelection(product));
      setActiveImage(0);
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [product?.id]);

  usePageMeta(
    product ? product.name : status === "loading" ? "Carregando produto" : "Produto não encontrado",
    product?.shortDescription,
  );

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const aSame = a.categoryId === product.categoryId ? 1 : 0;
        const bSame = b.categoryId === product.categoryId ? 1 : 0;
        if (aSame !== bSame) return bSame - aSame;
        return b.reviewCount - a.reviewCount;
      })
      .slice(0, 4);
  }, [products, product]);

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-surface" />
          <div className="space-y-4">
            <div className="h-4 w-1/3 animate-pulse rounded bg-surface" />
            <div className="h-9 w-full animate-pulse rounded bg-surface" />
            <div className="h-6 w-1/3 animate-pulse rounded bg-surface" />
            <div className="h-32 w-full animate-pulse rounded bg-surface" />
          </div>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-ink">Erro ao carregar o produto</h1>
        <p className="mt-2 text-sm text-muted">{errorMessage}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-6 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <EmptyState
          title="Produto não encontrado ou fora de linha"
          description="O link pode ter mudado ou esta peça saiu da curadoria atual. Confira os itens disponíveis no catálogo."
          actionLabel="Voltar ao catálogo"
          actionHref="/catalogo"
        />
      </div>
    );
  }

  const commerce = getProductCommerce(product.id);
  const isPartner = commerce.fulfillmentType === "partner_marketplace";
  const unitPrice = getEffectiveUnitPrice(product, selection);
  const discount = getDiscountPercent(unitPrice, product.compareAtPrice);
  const installmentLabel = getInstallmentDisplay(product, unitPrice);
  const favorited = isFavorite(product.id);
  const categoryName = getCategoryName(product.categoryId);

  const directActionUrl = buildProductActionUrl(product, {
    variantSelection: selection,
    quantity: isPartner ? 1 : quantity,
    placement: "pdp",
  });

  const partnerLabel =
    product.partnerLabel || commerce.partnerName || "marketplace parceiro";

  function handleAddToCart(openNow: boolean) {
    addItem(product!, {
      variantSelection: selection,
      quantity,
      openDrawer: openNow,
    });
    if (!openNow) {
      pushToast(`${product!.name} adicionado ao carrinho.`, {
        action: { label: "Ver carrinho", onClick: openCart },
      });
    }
  }

  function handleToggleFavorite() {
    const added = toggleFavorite(product!.id);
    pushToast(added ? "Produto salvo nos favoritos." : "Produto removido dos favoritos.", {
      tone: "info",
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link to="/" className="hover:text-brand">Início</Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to="/catalogo" className="hover:text-brand">Catálogo</Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to={`/catalogo?categoria=${product.categoryId}`} className="hover:text-brand">
          {categoryName}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="line-clamp-1 max-w-xs font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Galeria */}
        <div className="lg:col-span-6">
          <div className="photo-surface relative overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <SmartImage
              key={product.images[activeImage]?.src ?? "fallback"}
              src={product.images[activeImage]?.src ?? ""}
              alt={product.images[activeImage]?.alt ?? product.name}
              aspectClassName="aspect-square"
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 50vw"
              fit="contain"
            />
            {discount > 0 ? (
              <span className="nums absolute top-4 left-4 rounded-lg bg-amber-500 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                -{discount}%
              </span>
            ) : null}
          </div>

          {product.images.length > 1 ? (
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {product.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Ver imagem ${idx + 1} de ${product.name}`}
                  aria-pressed={activeImage === idx}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    activeImage === idx
                      ? "border-brand shadow-xs"
                      : "border-line opacity-80 hover:border-gray-300 hover:opacity-100"
                  }`}
                >
                  <img
                    src={withBasePath(img.src)}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-square w-full bg-white object-contain p-1"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Informações */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              to={`/catalogo?categoria=${product.categoryId}`}
              className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand hover:bg-blue-100"
            >
              {categoryName}
            </Link>
            {product.isNew ? (
              <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                Novidade
              </span>
            ) : null}
            <span className="text-muted">SKU {product.sku}</span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex items-center" aria-label={`Nota ${product.rating} de 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="nums font-bold text-ink">{product.rating.toFixed(1)}</span>
            <span className="nums text-xs text-muted">
              ({product.reviewCount.toLocaleString("pt-BR")} avaliações no anúncio)
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {product.shortDescription}
          </p>

          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span
                className="nums text-3xl font-extrabold tracking-tight text-ink"
                data-testid="pdp-price"
              >
                {formatBRL(unitPrice)}
              </span>
              {product.compareAtPrice && discount > 0 ? (
                <span className="nums text-sm text-muted line-through">
                  {formatBRL(product.compareAtPrice)}
                </span>
              ) : null}
            </div>
            <p className="nums mt-1 text-sm font-semibold text-muted">
              {installmentLabel}
            </p>
            <p className="mt-1.5 text-xs text-muted">
              {isPartner
                ? "Valor de referência da oferta curada — preço final confirmado na página do parceiro."
                : "Valor à vista na condição à vista (PIX/conforme condição vigente no checkout Cartpanda)."}
            </p>

            {product.variantGroups?.map((group) => {
              const current = selection[group.id];
              return (
                <fieldset key={group.id} className="mt-5 border-t border-line pt-4">
                  <legend className="text-xs font-bold text-ink">
                    {group.name}:{" "}
                    <span className="font-semibold text-muted">
                      {group.options.find((o) => o.id === current)?.label}
                    </span>
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.options.map((option) => {
                      const isSelected = current === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setSelection((prev) => ({ ...prev, [group.id]: option.id }))
                          }
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                            isSelected
                              ? "border-brand bg-brand-soft text-brand ring-1 ring-brand"
                              : "border-line bg-white text-ink hover:border-gray-400"
                          }`}
                        >
                          {option.colorHex ? (
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: option.colorHex }}
                              aria-hidden="true"
                            />
                          ) : null}
                          {option.label}
                          {typeof option.price === "number" ? (
                            <span className="nums text-[11px] text-muted">
                              ({formatBRL(option.price)})
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}

            {isPartner ? (
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
                <p className="flex items-start gap-2 text-xs font-bold text-amber-950">
                  <Store className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  Curadoria com origem transparente: parceiro {partnerLabel}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-amber-900">
                  Este item foi selecionado pela Digitenda, mas a venda, o recebimento do pagamento, a
                  emissão fiscal da venda, o envio e a garantia são feitos pelo vendedor no{" "}
                  <strong>{partnerLabel}</strong>. Você será redirecionado para o anúncio oficial ao
                  clicar abaixo.
                </p>
              </div>
            ) : (
              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-muted">
                <Truck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {product.shippingEstimate}
              </div>
            )}

            <div className="mt-5">
              {isPartner ? (
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={directActionUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-extrabold text-ink transition hover:bg-amber-400"
                    data-testid="partner-cta"
                  >
                    Ver oferta no {product.partnerLabel ?? "parceiro"}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleToggleFavorite}
                    aria-pressed={favorited}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-bold transition ${
                      favorited
                        ? "border-rose-200 bg-rose-50 text-rose-600"
                        : "border-line bg-white text-ink hover:bg-surface"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} aria-hidden="true" />
                    {favorited ? "Favoritado" : "Salvar"}
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-xl border border-line bg-page">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Diminuir quantidade"
                        className="flex h-12 w-11 items-center justify-center text-ink hover:bg-surface disabled:opacity-40"
                        disabled={quantity <= 1}
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span
                        className="nums min-w-10 text-center text-sm font-bold text-ink"
                        aria-label="Quantidade selecionada"
                      >
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(MAX_QTY_PER_LINE, q + 1))}
                        aria-label="Aumentar quantidade"
                        className="flex h-12 w-11 items-center justify-center text-ink hover:bg-surface disabled:opacity-40"
                        disabled={quantity >= MAX_QTY_PER_LINE}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(true)}
                      data-testid="pdp-buy-now"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white shadow-xs transition hover:bg-brand-hover"
                    >
                      Comprar agora
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleFavorite}
                      aria-label={favorited ? "Remover dos favoritos" : "Salvar nos favoritos"}
                      aria-pressed={favorited}
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition ${
                        favorited
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-line bg-white text-muted hover:text-ink"
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${favorited ? "fill-current" : ""}`} aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(false)}
                    data-testid="pdp-add-to-cart"
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-surface"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Adicionar ao carrinho
                  </button>

                  <a
                    href={directActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    Ou ir direto à oferta no checkout Cartpanda
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Nota da curadoria */}
          <div className="mt-5 rounded-2xl border border-blue-100 bg-brand-soft/60 p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-brand">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Nota da curadoria Digitenda
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink sm:text-sm">
              {product.curationNote}
            </p>
          </div>

          {/* Selos */}
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-line bg-white p-3">
              <ShieldCheck className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
              <p className="mt-1.5 text-[11px] font-semibold leading-tight text-ink">
                {isPartner ? "Origem informada" : "Checkout Cartpanda"}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-3">
              <RefreshCcw className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
              <p className="mt-1.5 text-[11px] font-semibold leading-tight text-ink">
                {isPartner ? "Troca no parceiro" : "Política clara"}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-3">
              <Check className="mx-auto h-5 w-5 text-brand" aria-hidden="true" />
              <p className="mt-1.5 text-[11px] font-semibold leading-tight text-ink">
                Ficha transparente
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detalhes, destaques e especificações */}
      <section aria-labelledby="product-details-heading" className="mt-14 border-t border-line pt-10 sm:mt-16">
        <h2 id="product-details-heading" className="text-xl font-extrabold text-ink sm:text-2xl">
          Detalhes da curadoria
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <h3 className="text-sm font-bold text-ink">Sobre o produto</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-ink">Por que vale a pena</h3>
              <ul className="mt-3 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="border-b border-line bg-surface px-5 py-3">
                <h3 className="text-sm font-bold text-ink">Especificações técnicas</h3>
              </div>
              <dl className="divide-y divide-line">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="text-xs font-semibold text-muted">{spec.label}</dt>
                    <dd className="text-xs leading-relaxed font-medium text-ink sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              {isPartner
                ? `Importante: para troca, devolução ou garantia de itens do parceiro ${partnerLabel}, utilize o canal de suporte da plataforma onde a compra foi concluída.`
                : "Precisa de ajuda com o pedido? Acesse nossa Central de Ajuda para saber como funciona o acompanhamento, troca e devolução em compras finalizadas via Cartpanda."}{" "}
              <Link to="/ajuda" className="font-semibold text-brand hover:underline">
                Ir para Central de Ajuda
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      <section aria-labelledby="related-heading" className="mt-14 border-t border-line pt-10 sm:mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="related-heading" className="text-xl font-extrabold text-ink sm:text-2xl">
            Outras escolhas da curadoria
          </h2>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
            Ver catálogo
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
