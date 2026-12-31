import { SearchCheck, LayoutGrid, Headphones, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const PILLARS = [
  {
    icon: SearchCheck,
    step: "01",
    title: "Seleção criteriosa",
    text: "Nem todo produto entra na vitrine. Analisamos utilidade real, especificações, facilidade de limpeza, durabilidade esperada e relação custo-benefício antes de curar uma oferta.",
  },
  {
    icon: LayoutGrid,
    step: "02",
    title: "Experiência sem ruído",
    text: "Sem pop-ups insistentes nem contadores que zeram a cada clique. Você vê ficha técnica objetiva, preço à vista, parcelamento e origem clara de cada oferta — inclusive quando o vendedor é um parceiro.",
  },
  {
    icon: Headphones,
    step: "03",
    title: "Suporte humano",
    text: "Dúvida sobre medida, compatibilidade ou pedido? Nosso atendimento fala português claro e orienta o caminho certo, seja dentro da Digitenda ou junto ao checkout/parceiro responsável.",
  },
];

export function EditorialSection() {
  return (
    <section aria-labelledby="editorial-heading" className="border-y border-line bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-brand uppercase">Nosso jeito de curar</p>
          <h2
            id="editorial-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
          >
            Por que a Digitenda
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Criamos a Digitenda com uma premissa simples: loja boa não precisa gritar. Precisa escolher
            bem, explicar direito e responder quando você precisa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                className="flex flex-col rounded-2xl border border-line bg-page p-6 transition hover:border-blue-200 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand shadow-xs ring-1 ring-line">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="nums text-xs font-extrabold text-muted">{pillar.step}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{pillar.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8">
          <Link
            to="/sobre"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand transition hover:text-brand-hover"
          >
            Conheça mais sobre a curadoria Digitenda
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
