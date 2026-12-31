import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Mail, Clock, MessageCircle } from "lucide-react";
import { InstitutionalPage } from "../../components/ui/InstitutionalPage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteConfig } from "../../config/site";
import { useCatalog } from "../../context/CatalogContext";
import { hasCartpandaCheckout } from "../../config/commerce";

interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Compras e Checkout",
    question: "Como finalizo minha compra na Digitenda?",
    answer:
      "Você escolhe os produtos no site, ajusta quantidades e cupom no carrinho lateral e clica em 'Finalizar compra na Cartpanda'. O pagamento e o registro do pedido são processados no ambiente seguro da Cartpanda. Caso sua seleção tenha mais de uma oferta na Cartpanda, apresentamos os links separados por oferta para concluir cada uma sem perder itens.",
  },
  {
    category: "Origem e Parceiros",
    question: "O que significa o selo 'Parceiro' em alguns produtos?",
    answer:
      "Indica um item de curadoria selecionada pela Digitenda, mas vendido e entregue por um marketplace parceiro. Nesses casos, o botão leva você diretamente ao anúncio no site do parceiro, onde preço final, frete, formas de pagamento, nota fiscal e prazos são confirmados. Esses itens não passam pelo checkout Cartpanda.",
  },
  {
    category: "Pagamento",
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "As opções disponíveis (PIX, cartão de crédito com parcelamento e boleto quando habilitado) aparecem diretamente no checkout Cartpanda da oferta escolhida, conforme configuração do vendedor. Para itens parceiros, as condições exibidas são as da plataforma parceira.",
  },
  {
    category: "Entrega e Prazos",
    question: "Como sei o prazo e o valor do frete?",
    answer:
      "O cálculo de frete e a previsão de entrega são feitos informando seu CEP na etapa de envio do checkout (Cartpanda ou parceiro), pois dependem do endereço de entrega e da transportadora da oferta. Não prometemos prazos fixos antes dessa simulação.",
  },
  {
    category: "Pedidos",
    question: "Como acompanho meu pedido após o pagamento?",
    answer:
      "Após a confirmação do pagamento no checkout Cartpanda, a atualização de status e o código de rastreio (quando disponível) são enviados para o e-mail informado na compra. Guarde o número do pedido para qualquer contato com o suporte.",
  },
  {
    category: "Trocas e Devoluções",
    question: "Posso desistir da compra ou devolver um produto?",
    answer:
      "Sim. Para compras online, o Código de Defesa do Consumidor assegura o direito de arrependimento em até 7 dias corridos a partir do recebimento do produto, com restituição dos valores pagos conforme a legislação. Consulte todos os detalhes, prazos e passos na nossa Política de Trocas e Devoluções. Para itens comprados em marketplace parceiro, o fluxo segue a política do marketplace e do vendedor parceiro.",
  },
  {
    category: "Produtos e Variantes",
    question: "As medidas e compatibilidades são garantidas?",
    answer:
      "Apresentamos especificações, dimensões e notas de uso com o máximo de transparência na ficha do produto. Ainda assim, recomendamos conferir a tabela de medidas completa e compatibilidade no anúncio de checkout antes de pagar, especialmente para organizadores de gaveta, mochilas (tamanho de notebook) e periféricos.",
  },
  {
    category: "Cupons e Favoritos",
    question: "Como uso cupons e onde ficam salvos meus favoritos?",
    answer:
      "O cupom pode ser informado no campo correspondente do carrinho lateral e é validado conforme regras de desconto e subtotal mínimo. Os cupons precisam estar ativos na oferta do checkout para incidir no pagamento final. Já os favoritos ficam gravados localmente no navegador deste dispositivo, sem exigir cadastro.",
  },
  {
    category: "Privacidade",
    question: "A Digitenda guarda dados do meu cartão?",
    answer:
      "Não. Os dados sensíveis de pagamento são digitados diretamente no ambiente de checkout da Cartpanda ou do parceiro responsável. A Digitenda utiliza armazenamento local do navegador apenas para lembrar carrinho, favoritos, cupom aplicado e preferências básicas (como fechamento da barra de avisos).",
  },
];

export function FaqPage() {
  usePageMeta("Central de Ajuda e FAQ");
  const { products } = useCatalog();
  const hasCartpanda = hasCartpandaCheckout(products);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = hasCartpanda
    ? FAQ_ITEMS
    : FAQ_ITEMS.map((item) => {
        if (item.question === "Como finalizo minha compra na Digitenda?") {
          return {
            ...item,
            answer:
              "Na página do produto, clique em 'Ver oferta no Mercado Livre' (ou em 'Comprar no parceiro' dentro do carrinho lateral). Você será levado direto ao anúncio do produto no Mercado Livre, onde escolhe cor/variação, aplica cupons do próprio anúncio e conclui o pagamento com segurança.",
          };
        }
        if (item.question === "O que significa o selo 'Parceiro' em alguns produtos?") {
          return {
            ...item,
            question: "O que significa o selo 'Parceiro' nos produtos?",
            answer:
              "Indica que a oferta foi selecionada pela curadoria Digitenda, mas é vendida, cobrada e entregue diretamente pelo marketplace parceiro (Mercado Livre). Preço final, cupom do anúncio, frete, formas de pagamento, nota fiscal e prazos são confirmados na página do Mercado Livre.",
          };
        }
        if (item.question === "Quais formas de pagamento são aceitas?") {
          return {
            ...item,
            answer:
              "As formas de pagamento (PIX, cartão de crédito em até o máximo de parcelas do anúncio, boleto quando disponível) e eventuais cupons do marketplace são os exibidos diretamente na página da oferta no Mercado Livre no momento da compra.",
          };
        }
        if (item.question === "Como acompanho meu pedido após o pagamento?") {
          return {
            ...item,
            answer:
              "O acompanhamento do pedido, atualização de status, código de rastreio e nota fiscal ficam disponíveis dentro da sua conta no Mercado Livre (em 'Compras'), pois a compra é registrada diretamente na plataforma parceira.",
          };
        }
        if (item.question === "Como uso cupons e onde ficam salvos meus favoritos?") {
          return {
            ...item,
            question: "Posso usar cupom de desconto e salvar favoritos?",
            answer:
              "Cupons do próprio anúncio ou da sua conta Mercado Livre podem ser aplicados na página de pagamento do parceiro. Os favoritos do site Digitenda ficam gravados localmente neste navegador, sem exigir cadastro.",
          };
        }
        return item;
      });

  return (
    <InstitutionalPage
      eyebrow="Suporte"
      title="Central de Ajuda"
      subtitle={hasCartpanda ? "Respostas diretas sobre compras na Cartpanda, ofertas de parceiros, entregas, trocas, cupons e privacidade." : "Respostas diretas sobre compras no Mercado Livre, ofertas de parceiros, entregas, trocas e privacidade."}
    >
      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-button-${idx}`;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-line bg-white transition hover:border-gray-300"
            >
              <h2>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-ink sm:text-base"
                >
                  <span>
                    <span className="mr-2 inline-block rounded-md bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand align-middle">
                      {item.category}
                    </span>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h2>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="border-t border-line bg-page px-5 py-4 text-sm leading-relaxed text-muted"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 rounded-2xl border border-line bg-page p-6 sm:grid-cols-2">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-ink">
            <MessageCircle className="h-5 w-5 text-brand" aria-hidden="true" />
            Ainda precisa de ajuda?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Envie seu nome, número do pedido (se houver) e descrição objetiva do que aconteceu.
            Responderemos no horário comercial.
          </p>
          <a
            href={`mailto:${siteConfig.contact.supportEmail}`}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-hover"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.contact.supportEmail}
          </a>
          <p className="mt-2 text-[11px] text-muted">E-mail placeholder — substituir pelo canal oficial.</p>
        </div>
        <div className="space-y-3 text-xs text-muted sm:pl-6">
          <p className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span>{siteConfig.contact.hours}</span>
          </p>
          <p>
            Para itens comprados em marketplace parceiro, informamos desde já o vendedor responsável e
            o canal correto de atendimento para não criar barreiras no seu direito de consumidor.
          </p>
          <p>
            Consulte também nossa{" "}
            <Link to="/trocas-e-devolucoes" className="font-semibold text-brand hover:underline">
              Política de Trocas e Devoluções
            </Link>
            .
          </p>
        </div>
      </div>
    </InstitutionalPage>
  );
}
