import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Star, Check, Sparkles, Truck } from "lucide-react";
import { siteConfig } from "../../config/site";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";
import { formatBRL, getDiscountPercent, getInstallmentDisplay } from "../../utils/format";
import { SmartImage } from "../ui/SmartImage";
import { SkeletonCard } from "../ui/SkeletonCard";

export function HeroSection() {
  const { products, status } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const heroProduct =
    products.find((p) => p.slug === "fone-bluetooth-tws-case") ??
    products.find((p) => p.isFeatured && p.badges.includes("mais-vendido")) ??
    products.find((p) => p.isFeatured);

  const { hero } = siteConfig.home;

  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white via-page to-page">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {hero.eyebrow}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-brand-hover sm:text-base"
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={hero.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-gray-300 hover:bg-surface sm:text-base"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-3 text-xs font-medium text-muted sm:grid-cols-3 sm:gap-4">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                Curadoria com critério de uso real
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {hasCartpanda ? "Compra protegida via Cartpanda" : "Compra segura no marketplace parceiro"}
              </li>
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                Regras claras de troca e devolução
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            {status === "loading" || !heroProduct ? (
              <SkeletonCard />
            ) : (
              <div className="relative mx-auto max-w-md rounded-2xl border border-line bg-white p-4 shadow-card-hover sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand">
                    Destaque da curadoria
                  </span>
                  {getDiscountPercent(heroProduct.price, heroProduct.compareAtPrice) > 0 ? (
                    <span className="nums rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                      -{getDiscountPercent(heroProduct.price, heroProduct.compareAtPrice)}% hoje
                    </span>
                  ) : null}
                </div>

                <Link to={`/produto/${heroProduct.slug}`} className="block overflow-hidden rounded-xl">
                  <SmartImage
                    src={heroProduct.images[0]?.src ?? ""}
                    alt={heroProduct.images[0]?.alt ?? heroProduct.name}
                    aspectClassName="aspect-[4/3]"
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 420px"
                    fit="contain"
                  />
                </Link>

                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                    <span className="nums font-bold text-ink">{heroProduct.rating.toFixed(1)}</span>
                    <span className="nums">
                      · {heroProduct.reviewCount.toLocaleString("pt-BR")} avaliações no anúncio
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-extrabold leading-snug text-ink">
                    <Link to={`/produto/${heroProduct.slug}`} className="hover:text-brand">
                      {heroProduct.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {heroProduct.shortDescription}
                  </p>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      {heroProduct.compareAtPrice ? (
                        <p className="nums text-xs text-muted line-through">
                          De {formatBRL(heroProduct.compareAtPrice)}
                        </p>
                      ) : null}
                      <p className="nums text-2xl font-extrabold tracking-tight text-ink">
                        {formatBRL(heroProduct.price)}
                        <span className="ml-1.5 text-xs font-medium text-muted">à vista</span>
                      </p>
                      <p className="nums mt-0.5 text-xs font-medium text-muted">
                        {getInstallmentDisplay(heroProduct, heroProduct.price)}
                      </p>
                    </div>
                    <Link
                      to={`/produto/${heroProduct.slug}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand"
                    >
                      Ver produto
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
