import { Link } from "react-router-dom";
import { InstitutionalPage } from "../../components/ui/InstitutionalPage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteConfig } from "../../config/site";

export function TermsPage() {
  usePageMeta("Termos de Uso");

  return (
    <InstitutionalPage
      eyebrow="Legal"
      title="Termos de Uso"
      subtitle="Condições gerais de uso do site digitenda.com.br, da vitrine de curadoria e dos redirecionamentos para checkout e parceiros."
    >
      <section>
        <h2 className="text-lg font-bold text-ink">1. Aceitação dos termos</h2>
        <p className="mt-2 text-muted">
          Ao acessar e navegar pelo site {siteConfig.domain}, você concorda com estes Termos de Uso e
          com nossa <Link to="/privacidade" className="font-semibold text-brand hover:underline">Política de Privacidade</Link>.
          Caso não concorde, recomendamos interromper a utilização do site.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">2. Natureza da Digitenda e origem das ofertas</h2>
        <p className="mt-2 text-muted">
          A Digitenda opera uma vitrine de curadoria de produtos. As ofertas exibidas podem ser concluídas
          de duas formas, sempre identificadas antes do clique:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          <li>
            <strong className="text-ink">Checkout Cartpanda:</strong> o pedido e o pagamento são
            processados na plataforma Cartpanda, sujeitos também aos termos e políticas da própria
            plataforma de checkout.
          </li>
          <li>
            <strong className="text-ink">Redirecionamento para marketplace parceiro:</strong> itens com
            identificação &quot;Parceiro&quot; redirecionam para sites externos (como Mercado Livre ou
            outro marketplace indicado na página do produto). Nesses casos, a compra é contratada
            diretamente com o vendedor do anúncio no respectivo ambiente, não com a Cartpanda.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">3. Preços, estoques, cupons e informações de produto</h2>
        <p className="mt-2 text-muted">
          Empenhamo-nos para manter descrições, fotos, especificações e preços atualizados, mas
          informações comerciais estão sujeitas a confirmação no checkout no momento da finalização da
          compra. Preços &quot;de&quot; correspondem a referências de comparação quando divulgados;
          descontos exibidos refletem a diferença para o preço à vista apresentado. Valores de frete,
          parcelamento e tributos (quando aplicáveis) são calculados na etapa de checkout.
        </p>
        <p className="mt-3 text-muted">
          Cupons promocionais possuem regras de validade, subtotal mínimo e restrições específicas.
          Descontos aplicados apenas visualmente no carrinho da vitrine dependem de cadastro e aceite
          correspondente na oferta de checkout da Cartpanda.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">4. Propriedade intelectual</h2>
        <p className="mt-2 text-muted">
          Marca, logotipo, identidade visual, textos originais, layout e códigos do site Digitenda são
          protegidos pela legislação de propriedade intelectual. Marcas de terceiros citadas pertencem
          aos seus respectivos donos. É vedada a reprodução comercial sem autorização prévia por escrito.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">5. Limitação de responsabilidade e boa-fé</h2>
        <p className="mt-2 text-muted">
          A Digitenda não se exime de suas responsabilidades legais perante o consumidor onde for
          solidariamente ou diretamente responsável nos termos do Código de Defesa do Consumidor. Quanto
          a compras efetuadas diretamente em marketplaces parceiros por meio de links indicados, as
          obrigações de fornecimento, emissão fiscal da venda, prazo de entrega e garantia do produto
          competem ao vendedor anunciante e à plataforma intermediadora, observado o art. 25 do CDC
          quando aplicável ao fornecedor responsável.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">6. Legislação aplicável e foro</h2>
        <p className="mt-2 text-muted">
          Estes Termos são regidos pelas leis da República Federativa do Brasil, em especial a Lei nº
          8.078/1990 (Código de Defesa do Consumidor) e a Lei nº 13.709/2018 (LGPD). Fica eleito o foro
          competente do domicílio do consumidor para dirimir controvérsias, conforme assegurado pela
          legislação consumerista.
        </p>
      </section>
    </InstitutionalPage>
  );
}
