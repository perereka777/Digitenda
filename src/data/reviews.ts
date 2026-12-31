import type { ReviewSample } from "../types";

/**
 * Seção "Avaliações Verificadas" da Home.
 *
 * IMPORTANTE (conformidade e não-engano):
 * Como o catálogo ainda está em dados mockados de pré-lançamento, os textos abaixo são
 * EXEMPLOS ILUSTRATIVOS do formato dos cards — nunca apresentados como depoimentos reais
 * de clientes que compraram. O componente exibe aviso discreto de demonstração e marca
 * os cards como exemplos. Substitua por avaliações coletadas após compras reais (e valide
 * juridicamente o rótulo "Compra verificada") antes do lançamento público.
 */
export const homeReviews: ReviewSample[] = [
  {
    id: "rev-01",
    authorName: "Helena V.",
    rating: 5,
    purchasedCategory: "casa-organizacao",
    productContext: "Organizadores de gaveta",
    comment:
      "Meça a altura da gaveta antes como eles orientam e dá tudo certo. Consegui separar os utensílios sem improvisar potes diferentes.",
    dateLabel: "Compra em Casa & Organização",
    isIllustrativeSample: true,
  },
  {
    id: "rev-02",
    authorName: "Caio T.",
    rating: 5,
    purchasedCategory: "tech-acessorios",
    productContext: "Mouse sem fio silencioso",
    comment:
      "Uso em home office e o clique não atrapalha mais nas reuniões. O peso é equilibrado e o curso da rolagem é suave.",
    dateLabel: "Compra em Tech & Acessórios",
    isIllustrativeSample: true,
  },
  {
    id: "rev-03",
    authorName: "Rafaela N.",
    rating: 4,
    purchasedCategory: "dia-a-dia",
    productContext: "Garrafa térmica 1L",
    comment:
      "A cor é fiel às fotos e a vedação não vaza na mochila. Só queria que acompanhasse uma escovinha para limpar a tampa.",
    dateLabel: "Compra em Dia a Dia",
    isIllustrativeSample: true,
  },
  {
    id: "rev-04",
    authorName: "Davi L.",
    rating: 5,
    purchasedCategory: "tech-acessorios",
    productContext: "Teclado mecânico compacto",
    comment:
      "Liberou espaço na mesa e continuo usando as setas normalmente. Embalagem chegou firme e o pagamento pelo checkout foi direto.",
    dateLabel: "Compra em Tech & Acessórios",
    isIllustrativeSample: true,
  },
  {
    id: "rev-05",
    authorName: "Marina C.",
    rating: 5,
    purchasedCategory: "dia-a-dia",
    productContext: "Bolsa térmica com alça",
    comment:
      "Cabe a marmita e mais um potinho de fruta. Gostei principalmente porque dá para lavar por dentro com pano úmido sem cheiro.",
    dateLabel: "Compra em Dia a Dia",
    isIllustrativeSample: true,
  },
  {
    id: "rev-06",
    authorName: "Vicente A.",
    rating: 4,
    purchasedCategory: "casa-organizacao",
    productContext: "Luminária articulada",
    comment:
      "A base é firme e o braço não desce sozinho. Achei o cabo um pouco curto para minha tomada, resolvi com extensão.",
    dateLabel: "Compra em Casa & Organização",
    isIllustrativeSample: true,
  },
];
