import { Link } from "react-router-dom";
import { ArrowRight, Clock, PackageCheck, Percent, Tag } from "lucide-react";
import { siteConfig } from "../../config/site";
import { useDayCountdown } from "../../hooks/useCountdown";
import { withBasePath } from "../../utils/assetUrl";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

export function OffersBanner() {
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const showTimer = siteConfig.home.showOfferTimer;
  const countdown = useDayCountdown(showTimer);

  return (
    <section aria-labelledby="offers-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-ink text-white shadow-card-hover">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold tracking-wide text-ink uppercase">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                Ofertas e combinações
              </span>

              <h2
                id="offers-heading"
                className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Combine curadoria e aproveite condições melhores.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
                {hasCartpanda
                  ? "Escolha itens que se complementam — como organizadores + luminária para o canto de trabalho ou garrafa térmica + bolsa térmica para a rotina — e confira os cupons vigentes no carrinho antes de fechar no checkout Cartpanda."
                  : "Escolha itens que se complementam — como organizadores + luminária para o canto de trabalho ou garrafa térmica + bolsa térmica para a rotina — e confira preço, cupom do anúncio e frete direto no Mercado Livre."}
              </p>

              <ul className="mt-6 space-y-2.5 text-xs font-medium text-gray-200 sm:text-sm">
                <li className="flex items-center gap-2">
                  <Percent className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  Descontos de referência visíveis sem inflar preço &quot;de&quot;
                </li>
                <li className="flex items-center gap-2">
                  <PackageCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  Seleção por categoria para montar kit sob medida
                </li>
              </ul>

              {showTimer ? (
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <div
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2"
                    role="timer"
                    aria-label={`Tempo restante das condições de hoje: ${countdown.hours} horas, ${countdown.minutes} minutos e ${countdown.seconds} segundos`}
                  >
                    <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span className="nums text-sm font-bold tracking-wider text-white">
                      {countdown.hoursLabel} : {countdown.minutesLabel} : {countdown.secondsLabel}
                    </span>
                  </div>
                  <p className="max-w-xs text-[11px] leading-snug text-gray-400">
                    {siteConfig.home.offersCutoffLabel}.
                  </p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/catalogo?ofertas=1"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-ink transition hover:bg-amber-300"
                >
                  Ver ofertas ativas
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/catalogo"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Montar meu kit
                </Link>
              </div>
            </div>

            <div className="relative min-h-64 bg-gray-900 lg:col-span-5 lg:min-h-full">
              <img
                src={withBasePath("/images/categories/kit-ofertas-banner.jpg")}
                alt="Composição de produtos selecionados da curadoria Digitenda para ofertas combinadas"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-ink/60 lg:via-transparent lg:to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
