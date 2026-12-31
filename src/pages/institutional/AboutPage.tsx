import { Link } from "react-router-dom";
import { ArrowRight, SearchCheck, Layers, MessageCircle, Store } from "lucide-react";
import { InstitutionalPage } from "../../components/ui/InstitutionalPage";
import { TrustStrip } from "../../components/layout/TrustStrip";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteConfig } from "../../config/site";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

export function AboutPage() {
  usePageMeta("Sobre a Digitenda");
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);

  return (
    <>
      <InstitutionalPage
        eyebrow="Sobre a Digitenda"
        title="Uma loja de curadoria, não um catálogo infinito"
        subtitle="A Digitenda nasceu para encurtar o caminho entre 'preciso disso para casa ou para o trabalho' e uma escolha bem feita."
      >
        <section>
          <h2 className="text-lg font-bold text-ink">O que fazemos</h2>
          <p className="mt-2 text-muted">
            A <strong className="text-ink">DIGITENDA</strong> (<code>{siteConfig.domain}</code>) é uma
            operação digital de curadoria de produtos nos segmentos{" "}
            <strong className="text-ink">Casa &amp; Organização</strong>,{" "}
            <strong className="text-ink">Tech &amp; Acessórios</strong> e{" "}
            <strong className="text-ink">Dia a Dia</strong>. Em vez de listar milhares de variações
            idênticas de fornecedores diferentes, mantemos um portfólio enxuto de itens com proposta de
            uso clara e ficha técnica direta.
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-page p-5">
            <SearchCheck className="h-6 w-6 text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-bold text-ink">Critério antes do volume</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Cada item entra por utilidade prática, clareza de especificação, facilidade de uso e
              manutenção, e relação custo-benefício.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-page p-5">
            <Store className="h-6 w-6 text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-bold text-ink">Origem sempre visível</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Diferenciamos com clareza ofertas com checkout na Cartpanda e ofertas de marketplace
              parceiro. Você sabe quem vende, quem cobra e quem entrega antes de clicar.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-page p-5">
            <Layers className="h-6 w-6 text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-bold text-ink">Conteúdo útil e sem exagero</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Descrições focadas em uso real, medidas, compatibilidade e limitações do produto — sem
              promessas absolutas que o item não sustenta.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-page p-5">
            <MessageCircle className="h-6 w-6 text-brand" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-bold text-ink">Atendimento sem labirinto</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Canais diretos de contato e orientação precisa sobre prazos, trocas, devoluções e
              encaminhamento de chamados quando a venda envolve parceiros.
            </p>
          </div>
        </div>

        <section>
          <h2 className="text-lg font-bold text-ink">Como funciona o modelo de venda</h2>
          {hasCartpanda ? (
            <>
              <p className="mt-2 text-muted">
                <strong className="text-ink">1. Curadoria com checkout Cartpanda:</strong> os produtos sem
                o selo de parceiro são finalizados no checkout da{" "}
                <strong className="text-ink">Cartpanda</strong>, plataforma de processamento de pedidos e
                pagamentos. Não armazenamos dados completos de cartão de crédito em nosso site.
              </p>
              <p className="mt-3 text-muted">
                <strong className="text-ink">2. Curadoria com parceiro de marketplace:</strong> alguns
                itens são sinalizados com o selo <em>&quot;Parceiro&quot;</em>. Nesses casos, a Digitenda
                atua na seleção e indicação da oferta, enquanto a compra é celebrada diretamente entre você
                e o vendedor dentro do marketplace indicado, seguindo as políticas e condições daquela
                plataforma.
              </p>
            </>
          ) : (
            <p className="mt-2 text-muted">
              <strong className="text-ink">Curadoria com parceiro de marketplace:</strong> os itens do
              catálogo são sinalizados com o selo <em>&quot;Parceiro&quot;</em>. A Digitenda atua na
              seleção e indicação da oferta, e a compra é celebrada diretamente entre você e o vendedor
              dentro do <strong className="text-ink">Mercado Livre</strong>, seguindo preços, cupons,
              formas de pagamento, frete e políticas daquela plataforma. Não armazenamos dados de cartão
              em nosso site.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-page p-5">
          <h2 className="text-sm font-bold text-ink">Dados corporativos (a preencher no lançamento)</h2>
          <ul className="mt-2 space-y-1 text-xs text-muted">
            <li>{siteConfig.contact.legalNamePlaceholder}</li>
            <li>{siteConfig.contact.cnpjPlaceholder}</li>
            <li>{siteConfig.contact.addressPlaceholder}</li>
            <li>Contato: {siteConfig.contact.email}</li>
          </ul>
          <Link
            to="/ajuda"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
          >
            Visitar Central de Ajuda
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>
      </InstitutionalPage>
      <TrustStrip compact />
    </>
  );
}
