import { Link } from "react-router-dom";
import { ArrowRight, AlertCircle } from "lucide-react";
import { HeroSection } from "../components/home/HeroSection";
import { TrustStrip } from "../components/layout/TrustStrip";
import { CategoryGrid } from "../components/catalog/CategoryGrid";
import { ProductCard } from "../components/catalog/ProductCard";
import { EditorialSection } from "../components/home/EditorialSection";
import { OffersBanner } from "../components/home/OffersBanner";
import { ReviewsSection } from "../components/home/ReviewsSection";
import { NewsletterSection } from "../components/home/NewsletterSection";
import { SkeletonCard } from "../components/ui/SkeletonCard";
import { useCatalog } from "../context/CatalogContext";
import { usePageMeta } from "../hooks/usePageMeta";

export function HomePage() {
  const { products, status, errorMessage, retry } = useCatalog();
  usePageMeta();

  const featured = products.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategoryGrid />

      <section aria-labelledby="featured-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-brand uppercase">
                Vitrine principal
              </p>
              <h2
                id="featured-heading"
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
              >
                Curadoria em destaque
              </h2>
              <p className="mt-2 text-sm text-muted">
                Itens escolhidos pela utilidade diária, avaliação consistente e relação custo-benefício.
              </p>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand transition hover:text-brand-hover"
            >
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {status === "loading" ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {Array.from({ length: 8 }, (_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : status === "error" ? (
            <div className="rounded-2xl border border-line bg-white p-8 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-amber-600" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-ink">{errorMessage}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-hover"
              >
                Tentar novamente
              </button>
            </div>
          ) : (
            <div
              data-testid="featured-grid"
              className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
            >
              {featured.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
          )}
        </div>
      </section>

      <EditorialSection />
      <OffersBanner />
      <ReviewsSection />
      <NewsletterSection />
    </>
  );
}
