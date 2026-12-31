import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  Tag,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Store,
  CheckCircle2,
  AlertCircle,
  Lock,
} from "lucide-react";
import { useCart, MAX_QTY_PER_LINE } from "../../context/CartContext";
import { useCatalog } from "../../context/CatalogContext";
import { useModalA11y } from "../../hooks/useModalA11y";
import {
  getProductCommerce,
  hasCartpandaCheckout,
  planCartCheckout,
} from "../../config/commerce";
import type { CartCheckoutPlan } from "../../config/commerce";
import { formatBRL } from "../../utils/format";
import { withBasePath } from "../../utils/assetUrl";
import { categories } from "../../data/products";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    estimatedSavings,
    discountAmount,
    totalEstimated,
    couponCode,
    couponValidation,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    removeItem,
    isCartOpen,
    closeCart,
    getLineUnitPrice,
  } = useCart();
  const { products, status: catalogStatus } = useCatalog();

  const containerRef = useRef<HTMLDivElement>(null);
  const [couponInput, setCouponInput] = useState("");
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [checkoutPlan, setCheckoutPlan] = useState<CartCheckoutPlan | null>(null);

  useModalA11y(isCartOpen, closeCart, containerRef);

  useEffect(() => {
    if (isCartOpen) {
      setCheckoutPlan(null);
      if (couponCode) {
        setCouponInput(couponCode);
      }
    }
  }, [isCartOpen, couponCode]);

  useEffect(() => {
    // Se o carrinho mudar após montar o painel de checkout, invalida o plano anterior para não enviar quantidade antiga.
    setCheckoutPlan(null);
  }, [items, couponCode]);

  const catalogById = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products],
  );

  const { cartpandaLines, partnerLines } = useMemo(() => {
    const cp: typeof items = [];
    const pt: typeof items = [];
    for (const item of items) {
      const commerce = getProductCommerce(item.productId);
      if (commerce.fulfillmentType === "partner_marketplace") pt.push(item);
      else cp.push(item);
    }
    return { cartpandaLines: cp, partnerLines: pt };
  }, [items]);

  const activeCouponCode =
    couponValidation?.status === "applied" ? (couponCode ?? undefined) : undefined;

  const partnerPlan = useMemo(() => {
    if (!isCartOpen || partnerLines.length === 0) return null;
    return planCartCheckout(items, products, { couponCode: activeCouponCode });
  }, [isCartOpen, partnerLines.length, items, products, activeCouponCode]);

  if (!isCartOpen) return null;

  function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    const result = applyCoupon(couponInput);
    if (result.status === "applied") {
      setFeedback({ ok: true, message: result.message });
    } else {
      setFeedback({ ok: false, message: result.message });
    }
  }

  function handleCheckoutCartpanda() {
    if (catalogStatus !== "success") return;
    const plan = planCartCheckout(items, products, {
      couponCode: activeCouponCode,
      extraTracking: { utm_content: "cart_checkout" },
    });
    setCheckoutPlan(plan);

    // Abre em nova aba para o cliente não perder o carrinho Digitenda (especialmente útil quando há mais de uma oferta ou itens parceiros).
    const firstUrl = plan.unifiedCartUrl || plan.checkoutGroups[0]?.checkoutUrl;
    if (firstUrl) {
      window.open(firstUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="fixed inset-0 z-[65]">
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs animate-fade-in"
        onClick={closeCart}
        aria-hidden="true"
      />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras Digitenda"
        data-testid="cart-drawer"
        className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-white shadow-drawer animate-fade-in"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="text-base font-bold text-ink">Seu carrinho</h2>
            <span className="nums rounded-full bg-surface px-2 py-0.5 text-xs font-bold text-muted">
              {totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-surface hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
              <ShoppingBag className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-ink">Seu carrinho está vazio</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Explore a curadoria Digitenda e adicione produtos escolhidos com critério real de uso.
            </p>
            <Link
              to="/catalogo"
              onClick={closeCart}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Explorar curadoria
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="mt-8 w-full border-t border-line pt-6 text-left">
              <p className="mb-3 text-xs font-bold tracking-wider text-muted uppercase">
                Comece por uma categoria
              </p>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/catalogo?categoria=${cat.id}`}
                    onClick={closeCart}
                    className="flex items-center justify-between rounded-xl border border-line bg-page px-4 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
                  >
                    {cat.name}
                    <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartpandaLines.length > 0 ? (
                <section aria-label="Itens com checkout Cartpanda">
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-ink">
                    <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
                    Curadoria Digitenda · Checkout Cartpanda
                  </p>
                  <ul className="space-y-3">
                    {cartpandaLines.map((item) => {
                      const product = catalogById.get(item.productId);
                      const unit = getLineUnitPrice(item);
                      return (
                        <li
                          key={`${item.productId}-${item.variantKey}`}
                          className="flex gap-3 rounded-2xl border border-line bg-white p-3"
                        >
                          <Link
                            to={`/produto/${product?.slug ?? ""}`}
                            onClick={closeCart}
                            className="shrink-0"
                          >
                            <img
                              src={withBasePath(product?.images[0]?.src)}
                              alt={product?.images[0]?.alt ?? "Produto"}
                              className="h-20 w-20 rounded-xl bg-surface object-cover"
                            />
                          </Link>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                to={`/produto/${product?.slug ?? ""}`}
                                onClick={closeCart}
                                className="line-clamp-2 text-xs font-bold text-ink hover:text-brand sm:text-sm"
                              >
                                {product?.name ?? "Produto"}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.productId, item.variantKey)}
                                aria-label={`Remover ${product?.name ?? "item"} do carrinho`}
                                className="shrink-0 rounded-md p-1 text-muted transition hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                            {item.variantLabel ? (
                              <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">
                                {item.variantLabel}
                              </p>
                            ) : null}
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="inline-flex items-center rounded-lg border border-line bg-page">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.variantKey,
                                      item.quantity - 1,
                                    )
                                  }
                                  aria-label={`Diminuir quantidade de ${product?.name ?? "item"}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-l-lg text-ink hover:bg-surface"
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span className="nums min-w-7 text-center text-xs font-bold text-ink">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.variantKey,
                                      Math.min(MAX_QTY_PER_LINE, item.quantity + 1),
                                    )
                                  }
                                  aria-label={`Aumentar quantidade de ${product?.name ?? "item"}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-r-lg text-ink hover:bg-surface"
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                              <span className="nums text-sm font-extrabold text-ink">
                                {formatBRL(unit * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}

              {partnerLines.length > 0 ? (
                <section
                  aria-label="Itens de marketplace parceiro"
                  className={cartpandaLines.length > 0 ? "mt-6 border-t border-line pt-5" : ""}
                >
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-ink">
                    <Store className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    Ofertas de marketplace parceiro
                  </p>
                  <p className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
                    Transparência de origem: estes itens são vendidos e entregues pelo parceiro
                    indicado, com pagamento e pós-venda conduzidos no anúncio de origem
                    {hasCartpandaCheckout(products) ? " (fora do checkout Cartpanda)" : ""}.
                  </p>
                  <ul className="space-y-3">
                    {partnerLines.map((item) => {
                      const product = catalogById.get(item.productId);
                      const unit = getLineUnitPrice(item);
                      const partnerEntry = partnerPlan?.partnerItems.find(
                        (p) =>
                          p.item.productId === item.productId &&
                          p.item.variantKey === item.variantKey,
                      );
                      const partnerName =
                        getProductCommerce(item.productId).partnerName ||
                        product?.partnerLabel ||
                        "Marketplace parceiro";
                      return (
                        <li
                          key={`${item.productId}-${item.variantKey}`}
                          className="rounded-2xl border border-amber-200 bg-white p-3"
                        >
                          <div className="flex gap-3">
                            <img
                              src={withBasePath(product?.images[0]?.src)}
                              alt={product?.images[0]?.alt ?? "Produto parceiro"}
                              className="h-16 w-16 shrink-0 rounded-xl bg-surface object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  to={`/produto/${product?.slug ?? ""}`}
                                  onClick={closeCart}
                                  className="line-clamp-2 text-xs font-bold text-ink hover:text-brand sm:text-sm"
                                >
                                  {product?.name ?? "Produto parceiro"}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.productId, item.variantKey)}
                                  aria-label={`Remover ${product?.name ?? "item parceiro"} do carrinho`}
                                  className="shrink-0 rounded-md p-1 text-muted hover:bg-rose-50 hover:text-rose-600"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                              <p className="mt-0.5 text-[11px] text-muted">
                                {item.variantLabel ? `${item.variantLabel} · ` : ""}
                                {item.quantity}x {formatBRL(unit)} ={" "}
                                <strong className="nums text-ink">
                                  {formatBRL(unit * item.quantity)}
                                </strong>
                              </p>
                            </div>
                          </div>
                          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line pt-2.5">
                            <span className="line-clamp-1 text-[10px] text-muted">{partnerName}</span>
                            {partnerEntry ? (
                              <a
                                href={partnerEntry.actionUrl}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 text-[11px] font-bold text-ink transition hover:bg-amber-400"
                              >
                                Comprar no parceiro
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}

              {checkoutPlan ? (
                <div
                  data-testid="checkout-handoff-panel"
                  className="mt-5 rounded-2xl border border-brand/25 bg-brand-soft p-4"
                  role="region"
                  aria-label="Continuar compra na Cartpanda"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-ink">
                    <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
                    Continuar no checkout seguro Cartpanda
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {checkoutPlan.unifiedCartUrl
                      ? "Sua seleção foi preparada para um carrinho unificado na Cartpanda."
                      : checkoutPlan.checkoutGroups.length > 1
                        ? `Sua curadoria contém ${checkoutPlan.checkoutGroups.length} ofertas diferentes na Cartpanda. Conclua cada oferta abaixo — seus itens, cupom e UTMs seguem identificados.`
                        : "Abrimos o checkout Cartpanda em uma nova aba. Se o navegador bloqueou a janela, clique no botão abaixo."}
                  </p>

                  {checkoutPlan.unifiedCartUrl ? (
                    <a
                      href={checkoutPlan.unifiedCartUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-hover"
                    >
                      Abrir carrinho unificado na Cartpanda
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {checkoutPlan.checkoutGroups.map((group, idx) => (
                        <li key={group.checkoutUrl} className="rounded-xl bg-white p-3 shadow-xs">
                          <p className="text-xs font-semibold text-ink">
                            Oferta {idx + 1} ·{" "}
                            <span className="text-muted">
                              {group.entries.map((e) => e.slug).join(", ")}
                            </span>
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="nums text-xs font-bold text-ink">
                              {formatBRL(group.subtotal)}
                            </span>
                            <a
                              href={group.checkoutUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid={`cartpanda-checkout-link-${idx}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-white transition hover:bg-brand-hover"
                            >
                              Finalizar esta oferta
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>

            <div className="border-t border-line bg-white px-5 pt-4 pb-5 shadow-[0_-8px_20px_-12px_rgb(17_24_39/0.12)]">
              {/* Cupom (apenas quando há itens Cartpanda elegíveis no carrinho) */}
              {cartpandaLines.length > 0 ? (
              couponValidation?.status === "applied" && couponCode ? (
                <div className="mb-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    Cupom {couponCode} aplicado
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponInput("");
                      setFeedback(null);
                    }}
                    className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="mb-3">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag
                        className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Cupom de desconto"
                        aria-label="Código do cupom"
                        className="h-10 w-full rounded-xl border border-line bg-page pr-3 pl-9 text-xs font-semibold tracking-wide text-ink uppercase placeholder:normal-case placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="h-10 shrink-0 rounded-xl border border-ink bg-white px-4 text-xs font-bold text-ink transition hover:bg-ink hover:text-white"
                    >
                      Aplicar
                    </button>
                  </div>
                  {feedback ? (
                    <p
                      role="status"
                      data-testid="coupon-feedback"
                      className={`mt-2 flex items-start gap-1.5 text-xs ${
                        feedback.ok ? "text-emerald-700" : "text-amber-800"
                      }`}
                    >
                      {feedback.ok ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{feedback.message}</span>
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-muted">
                      Código de demonstração: <strong className="font-semibold">DIGITENDA10</strong> (mín. R$ 99).
                    </p>
                  )}
                </form>
              )
              ) : null}

              {/* Totais */}
              <dl className="space-y-1.5 text-xs">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="nums font-semibold text-ink">{formatBRL(subtotal)}</dd>
                </div>
                {estimatedSavings > 0 ? (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Economia estimada (de/por)</dt>
                    <dd className="nums font-semibold">- {formatBRL(estimatedSavings)}</dd>
                  </div>
                ) : null}
                {discountAmount > 0 ? (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Desconto do cupom</dt>
                    <dd className="nums font-semibold">- {formatBRL(discountAmount)}</dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between border-t border-line pt-2.5 text-ink">
                  <dt className="text-sm font-bold">Total estimado</dt>
                  <dd className="nums text-xl font-extrabold" data-testid="cart-subtotal-total">
                    {formatBRL(totalEstimated)}
                  </dd>
                </div>
              </dl>

              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Frete, parcelamento e valores finais são confirmados no checkout correspondente.
                {partnerLines.length > 0 && cartpandaLines.length > 0
                  ? " Cupom incide apenas sobre itens Cartpanda; itens parceiros são pagos separadamente no site do parceiro."
                  : partnerLines.length > 0
                    ? " Cada item parceiro é pago e acompanhado diretamente na página do anúncio no site do parceiro."
                    : ""}
              </p>

              {cartpandaLines.length > 0 ? (
                <button
                  type="button"
                  onClick={handleCheckoutCartpanda}
                  disabled={catalogStatus !== "success"}
                  data-testid="checkout-cartpanda-button"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Finalizar compra na Cartpanda
                </button>
              ) : (
                <p className="mt-3 rounded-xl bg-surface px-3 py-2.5 text-center text-xs font-medium text-muted">
                  Seu carrinho contém apenas itens parceiros. Use os botões &quot;Comprar no parceiro&quot; acima.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
