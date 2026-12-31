import { Star, BadgeCheck, Info } from "lucide-react";
import { homeReviews } from "../../data/reviews";
import { getCategoryName } from "../../data/products";

export function ReviewsSection() {
  const hasIllustrative = homeReviews.some((r) => r.isIllustrativeSample);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-y border-line bg-surface/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-brand uppercase">
            {hasIllustrative ? "Padrão de avaliação pós-lançamento" : "Avaliações verificadas"}
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            Transparência do pedido ao unboxing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {hasIllustrative
              ? "Queremos avaliações que falem de uso real — medidas, acabamento, prazo e atendimento. Os cards abaixo mostram o formato do espaço com exemplos claramente identificados."
              : "Avaliações enviadas por clientes com pedido concluído. Publicamos críticas construtivas junto com as notas máximas."}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Nota ${review.rating} de 5`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {review.isIllustrativeSample ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-[10px] font-semibold text-muted">
                    <Info className="h-3 w-3" aria-hidden="true" />
                    Exemplo ilustrativo
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                    <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                    Compra verificada
                  </span>
                )}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                &ldquo;{review.comment}&rdquo;
              </blockquote>

              <div className="mt-5 border-t border-line pt-3.5">
                <p className="text-sm font-bold text-ink">{review.authorName}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                  <span className="rounded-md bg-brand-soft px-2 py-0.5 font-medium text-brand">
                    {getCategoryName(review.purchasedCategory)}
                  </span>
                  <span>· {review.productContext}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {hasIllustrative ? (
          <p className="mt-6 text-xs leading-relaxed text-muted">
            Nota de transparência: como o catálogo está em configuração de pré-lançamento, os cards
            acima são exemplos ilustrativos para demonstração do layout e não representam depoimentos
            reais de clientes. Após o lançamento, exibiremos exclusivamente avaliações vinculadas a
            pedidos concluídos e marcadas como &quot;Compra verificada&quot;.
          </p>
        ) : null}
      </div>
    </section>
  );
}
