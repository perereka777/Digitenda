import { Link } from "react-router-dom";
import { InstitutionalPage } from "../../components/ui/InstitutionalPage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteConfig } from "../../config/site";

export function ReturnsPage() {
  usePageMeta("Política de Trocas e Devoluções");

  return (
    <InstitutionalPage
      eyebrow="Suporte"
      title="Política de Trocas e Devoluções"
      subtitle="Regras claras de arrependimento, produto com defeito e avaria no transporte — respeitando o Código de Defesa do Consumidor (Lei nº 8.078/90)."
    >
      <section>
        <h2 className="text-lg font-bold text-ink">1. Quem responde por qual pedido</h2>
        <p className="mt-2 text-muted">
          A forma de solicitar troca, devolução ou garantia depende de onde sua compra foi concluída:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          <li>
            <strong className="text-ink">Compras com checkout Cartpanda:</strong> iniciadas por meio da
            nossa Central de Atendimento ou pelos canais de suporte do próprio pedido gerado no checkout
            Cartpanda, com encaminhamento da solicitação ao responsável pela oferta.
          </li>
          <li>
            <strong className="text-ink">Compras em marketplace parceiro (selo &quot;Parceiro&quot;):</strong>{" "}
            a relação de compra e venda ocorre diretamente com o vendedor anunciante dentro do
            marketplace indicado. Trocas, devoluções, estornos e garantia devem ser solicitados pelo
            painel de compras ou canal de suporte daquela plataforma, observando também as regras do
            próprio marketplace. A Digitenda orienta o caminho correto caso precise de ajuda para localizar o canal.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">2. Direito de arrependimento (7 dias corridos)</h2>
        <p className="mt-2 text-muted">
          Conforme o art. 49 do Código de Defesa do Consumidor, compras realizadas fora do
          estabelecimento comercial físico (por internet) podem ser devolvidas no prazo de{" "}
          <strong className="text-ink">7 (sete) dias corridos</strong>, contados do recebimento do
          produto ou da assinatura do pedido, sem necessidade de apresentar motivo.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          <li>
            O produto deve ser devolvido na embalagem original, acompanhado de todos os acessórios,
            manuais, brindes (quando houver) e comprovante de compra.
          </li>
          <li>
            De acordo com a legislação vigente, os valores efetivamente pagos pelo consumidor (incluindo
            o frete de ida pago na compra) são restituídos integralmente. O custo e o arranjo da logística
            reversa devem ser informados de forma clara pelo atendimento antes do envio do produto.
          </li>
          <li>
            O estorno no cartão de crédito ocorre pelo prazo operacional da administradora/carteira
            digital; em PIX ou boleto, a restituição segue a forma de pagamento original ou transferência
            para conta de titularidade do comprador.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">3. Produto com defeito ou avaria na entrega</h2>
        <p className="mt-2 text-muted">
          Se o item apresentar vício ou defeito de funcionamento não causado por mau uso, o consumidor
          tem direito à solução prevista nos arts. 18 e 24 do Código de Defesa do Consumidor:
          preferencialmente substituição do produto por outro da mesma espécie em perfeito estado,
          restituição imediata da quantia paga ou abatimento proporcional do preço, observado o prazo
          legal de reparo quando aplicável.
        </p>
        <p className="mt-3 text-muted">
          Em caso de <strong className="text-ink">avaria aparente no transporte</strong> (caixa
          amassada, lacre rompido, peça quebrada), recomendamos registrar a ocorrência no comprovante de
          entrega (quando possível), tirar fotos da embalagem e do produto e abrir solicitação em até{" "}
          <strong className="text-ink">7 dias corridos</strong> após o recebimento. O prazo de 7 dias
          para reclamação de vício aparente ou defeito de conservação segue contado do recebimento,
          conforme art. 26 do CDC (e prazos legais aplicáveis para vícios ocultos).
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-ink">4. O que pode impedir a devolução simples</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted">
          <li>Uso inadequado, queda, contato com líquidos não previstos no manual ou tentativa de conserto por terceiros não autorizados;</li>
          <li>Ausência de comunicação prévia de devolução (recomendado para liberar o envio seguro e o acompanhamento do estorno);</li>
          <li>Produtos de uso higiênico/pessoal com lacre de proteção violado, quando houver, respeitada sempre a legislação sanitária e do consumidor aplicável.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-line bg-page p-6">
        <h2 className="text-lg font-bold text-ink">5. Passo a passo para solicitar</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">
          <li>Localize o número do pedido e o e-mail usado na compra.</li>
          <li>Envie mensagem para <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-brand underline">{siteConfig.contact.email}</a> (placeholder) com o assunto &quot;Troca/Devolução + nº do pedido&quot;.</li>
          <li>Aguarde as instruções de envio reverso ou coleta antes de postar o item.</li>
          <li>Após o recebimento e análise de conformidade no centro de retorno, a substituição ou o estorno é processado dentro dos prazos legais.</li>
        </ol>
        <p className="mt-4 text-xs text-muted">
          Dúvidas adicionais? Acesse a{" "}
          <Link to="/ajuda" className="font-semibold text-brand hover:underline">Central de Ajuda</Link>.
        </p>
      </section>
    </InstitutionalPage>
  );
}
