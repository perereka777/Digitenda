import type {
  CartItem,
  FulfillmentType,
  Product,
  VariantSelection,
} from "../types";

export type { FulfillmentType } from "../types";

/**
 * Camada centralizada de comércio — DIGITENDA / Cartpanda.
 *
 * Onde editar:
 * - checkoutProvider e checkoutBaseUrl ficam aqui (checkoutBaseUrl também aceita VITE_CHECKOUT_BASE_URL).
 * - productCommerceMap mapeia cada productId para checkoutUrl, variantCheckoutUrls,
 *   fulfillmentType, partnerUrl (opcional) e trackingParams (UTM).
 *
 * Como trocar os links mockados pelos reais:
 * 1. No painel da Cartpanda, copie o "Link de checkout" de cada oferta/produto.
 * 2. Substitua o valor de checkoutUrl do produto correspondente em productCommerceMap abaixo.
 * 3. Para variações com ofertas diferentes na Cartpanda, preencha variantCheckoutUrls usando:
 *    - a chave composta (ex.: "cor=preto" ou "cor=preto|voltagem=bivolt") OU
 *    - apenas o id da opção (ex.: "preto") quando houver um único grupo de variação.
 * 4. Para itens curados via marketplace parceiro (redirecionamento explícito), use
 *    fulfillmentType: "partner_marketplace" e preencha partnerUrl. Esses itens NUNCA são
 *    enviados silenciosamente ao checkout Cartpanda.
 */

export interface TrackingParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  [key: string]: string | undefined;
}

export interface ProductCommerceConfig {
  checkoutUrl: string;
  variantCheckoutUrls?: Record<string, string>;
  fulfillmentType: FulfillmentType;
  /** Usado apenas quando fulfillmentType === "partner_marketplace" (redirecionamento explícito). */
  partnerUrl?: string;
  /** Nome exibido de forma transparente para o cliente quando vier de marketplace parceiro. */
  partnerName?: string;
  trackingParams: TrackingParams;
}

export interface CouponConfig {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSubtotal: number;
  label: string;
}

const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};

export const commerceConfig = {
  checkoutProvider: "cartpanda" as const,
  checkoutBaseUrl:
    env.VITE_CHECKOUT_BASE_URL?.trim().replace(/\/+$/, "") || "https://pedido.cartpanda.com",
  currency: "BRL",
  currencyLocale: "pt-BR",
  defaultMaxInstallments: 6,
  storeDomain: "digitenda.com.br",

  defaultTrackingParams: {
    utm_source: "digitenda",
    utm_medium: "curadoria_site",
    utm_campaign: "digitenda_home",
  } satisfies TrackingParams,

  /**
   * Link permanente de carrinho multi-itens da loja (opcional).
   * Se a Cartpanda fornecer um permalink de carrinho para a conta, informe aqui ou via env
   * para fechar vários itens em uma única URL. Caso contrário, o fluxo agrupa os itens por
   * checkoutUrl oficial e orienta o cliente de forma limpa.
   */
  cartPermalinkUrl: "",

  /** Cupons visuais de pré-lançamento — validar/sincronizar com os cupons cadastrados na Cartpanda. */
  coupons: [
    {
      code: "DIGITENDA10",
      type: "percent",
      value: 10,
      minSubtotal: 99,
      label: "10% de desconto na curadoria",
    },
    {
      code: "VIP15",
      type: "percent",
      value: 15,
      minSubtotal: 249,
      label: "15% de desconto Lista VIP",
    },
  ] satisfies CouponConfig[],

  /** Parâmetros adicionais a anexar quando o cliente chega com UTMs na URL da loja. */
  forwardIncomingUtms: true,
};

/** Mapa por productId — camada única para vincular ofertas Cartpanda e parceiros. */
export const productCommerceMap: Record<string, ProductCommerceConfig> = {
  "prod-fone-tws": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/26gH8NL",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "fone-bluetooth-tws-case",
    },
  },
  "prod-teclado-mecanico": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/28Fbhyf",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "teclado-mecanico-compacto",
    },
  },
  "prod-mouse-wireless": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2xwQG7S",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "mouse-sem-fio-ergonomico",
    },
  },
  "prod-caixa-som": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2fKXq1t",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "caixa-som-bluetooth-portatil",
    },
  },
  "prod-smartwatch-partner": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2T33rMQ",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "smartwatch-amoled-chamadas",
    },
  },
  "prod-organizador-gaveta": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1d9vbAE",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "kit-organizadores-gaveta",
    },
  },
  "prod-luminaria-mesa": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1fr3zK2",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "luminaria-mesa-articulada",
    },
  },
  "prod-umidificador-difusor": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2bSVExt",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "mini-umidificador-egg",
    },
  },
  "prod-aspirador-partner": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2Woj9Un",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "aspirador-karcher-vcl-2",
    },
  },
  "prod-garrafa-termica": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/26LZsDV",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "garrafa-termica-inox-1l",
    },
  },
  "prod-mochila-urbana": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2LK1Lts",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "mochila-urbana-impermeavel",
    },
  },
  "prod-bolsa-termica": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2sv5vKd",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "bolsa-termica-marmita",
    },
  },
  "prod-planner-semanal": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1voKcmo",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "planner-semanal-visao-mensal-semanal",
    },
  },
  "prod-link-1yzrF85": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1yzrF85",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "jogo-panelas-brinox-ceramic-life-6-pecas",
    },
  },
  "prod-link-2Yi962f": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2Yi962f",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "controle-sem-fio-joystick-redfin-bluetooth-ps4-pc",
    },
  },
  "prod-link-32doTyG": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/32doTyG",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "lavadora-alta-pressao-wap-wl-1800-1400w-1500psi",
    },
  },
  "prod-link-2KHSPRz": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2KHSPRz",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "power-bank-20000mah-turbo-22-5w-display-digital",
    },
  },
  "prod-link-27qWCUT": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/27qWCUT",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "chinelo-unissex-havaianas-top-liso",
    },
  },
  "prod-link-1xN5BBS": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1xN5BBS",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "kit-6-cuecas-boxer-sem-costura-polo-wear-microfibra",
    },
  },
  "prod-link-1vYEm2o": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1vYEm2o",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "kit-4-camisetas-dry-fit-sandrini-masculina",
    },
  },
  "prod-link-1SsEZ7L": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1SsEZ7L",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "whey-protein-concentrado-1kg-morango-dark-lab",
    },
  },
  "prod-link-2hpXHh4": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2hpXHh4",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "ventilador-arno-coluna-essential-40cm-6-pas-ve2c",
    },
  },
  "prod-link-2iYfTic": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2iYfTic",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "kit-8-pilhas-recarregaveis-carregador-rapido-bivolt-aa-aaa",
    },
  },
  "prod-link-2RYfBp6": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2RYfBp6",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "camera-dupla-seguranca-lampada-wifi-full-hd-360",
    },
  },
  "prod-link-22Dotic": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/22Dotic",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "bicicleta-eletrica-bikelete-smart-mt2-500w-48v",
    },
  },
  "prod-link-322BFFT": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/322BFFT",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "jogo-3-potes-vidro-canelado-tampa-preta-mantimentos",
    },
  },
  "prod-link-13qS8Dw": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/13qS8Dw",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "protetor-solar-facial-cor-fps-70-loreal-solar-expertise-cor-7",
    },
  },
  "prod-link-29uYxgP": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/29uYxgP",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "kit-9-pares-meias-puma-algodao-sapatilha-invisivel",
    },
  },
  "prod-link-2FV727t": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2FV727t",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "bolsa-porta-garrafa-termica-alca-transversal-neoprene",
    },
  },
  "prod-link-1gvwnKH": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1gvwnKH",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "perfume-arabe-masculino-dhahab-asad-green-100ml",
    },
  },
  "prod-link-21SjPte": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/21SjPte",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "kit-material-escolar-completo-lapis-cor-canetas-marca-texto",
    },
  },
  "prod-link-11nKwoA": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/11nKwoA",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "medidor-pressao-arterial-digital-nixzen-voz-portugues",
    },
  },
  "prod-link-1bKnQep": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1bKnQep",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "jogo-6-tacas-champanhe-cristal-gastro-colibri-titanium-180ml",
    },
  },
  "prod-link-1ip5xWh": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1ip5xWh",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "kit-2-cobertores-mantinhas-microfibra-casal",
    },
  },
  "prod-link-1TbW2K4": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1TbW2K4",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "kit-relogio-feminino-champion-digital-ch40086v-dourado",
    },
  },
  "prod-link-1c5kTxB": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1c5kTxB",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "ventilador-portatil-ezra-recarregavel-100-velocidades-360",
    },
  },
  "prod-link-2xTQrWV": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2xTQrWV",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "jogo-panelas-ceramicas-gamma-vienna-stone-5-pecas-inducao",
    },
  },
  "prod-link-2X4uDKK": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2X4uDKK",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "panela-pressao-ceramica-dinda-home-4-2l-cinza",
    },
  },
  "prod-link-2LLRCKR": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2LLRCKR",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "fogareiro-portatil-gas-zaza-camping-maleta-acendimento",
    },
  },
  "prod-link-1hbkPUs": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1hbkPUs",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a-dia",
      utm_content: "kit-relogio-feminino-colar-pingente-brincos-ouro-18k",
    },
  },
  "prod-link-1t2pdA3": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1t2pdA3",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "kit-banheiro-3-pecas-tapete-bolinha-antiderrapante",
    },
  },
  "prod-link-2Z1FHDy": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2Z1FHDy",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "dia_a_dia",
      utm_content: "kit-5-camisetas-basicas-masculina-dry-fit-lisa",
    },
  },
  "prod-link-2cUmGZJ": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2cUmGZJ",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "mesa-dobravel-portatil-vira-maleta-180m-branca",
    },
  },
  "prod-link-2zkuMVA": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2zkuMVA",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "guarda-sol-ombrelone-3-metros-madeira-verde",
    },
  },
  "prod-link-1yq6bre": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/1yq6bre",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "guarda-sol-ombrelone-2m-franja-off-white",
    },
  },
  "prod-link-2uMskRb": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2uMskRb",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "casa_organizacao",
      utm_content: "ombrelone-guarda-sol-240m-madeira-tauari-bagum",
    },
  },
  "prod-link-2rnybdd": {
    fulfillmentType: "partner_marketplace",
    checkoutUrl: "",
    partnerUrl: "https://meli.la/2rnybdd",
    partnerName: "Mercado Livre (marketplace parceiro)",
    trackingParams: {
      utm_source: "digitenda",
      utm_medium: "curadoria_parceiro",
      utm_campaign: "tech_acessorios",
      utm_content: "controle-gamesir-t4-nova-lite-hall-effect-sem-fio-cinza",
    },
  },
};

export function getProductCommerce(productId: string): ProductCommerceConfig {
  const entry = productCommerceMap[productId];
  if (!entry) {
    return {
      checkoutUrl: "",
      fulfillmentType: "cartpanda_checkout",
      trackingParams: { ...commerceConfig.defaultTrackingParams },
    };
  }
  return entry;
}

export function isPartnerProduct(productId: string): boolean {
  return getProductCommerce(productId).fulfillmentType === "partner_marketplace";
}

/** Indica se o catálogo ainda possui ao menos um produto com checkout Cartpanda (liga textos e cupons Cartpanda). */
export function hasCartpandaCheckout(products: ReadonlyArray<{ id: string }>): boolean {
  return products.some((p) => getProductCommerce(p.id).fulfillmentType === "cartpanda_checkout");
}

export function getProductFulfillmentType(productId: string): FulfillmentType {
  return getProductCommerce(productId).fulfillmentType;
}

/** Gera chave canônica estável a partir da seleção de variações ({ cor: "preto" } -> "cor=preto"). */
export function buildVariantKey(selection?: VariantSelection): string {
  if (!selection) return "";
  return Object.keys(selection)
    .sort()
    .filter((key) => Boolean(selection[key]))
    .map((key) => `${key}=${selection[key]}`)
    .join("|");
}

function resolveAbsoluteUrl(rawUrl: string): URL {
  const trimmed = rawUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return new URL(trimmed);
  }
  const base = `${commerceConfig.checkoutBaseUrl.replace(/\/+$/, "")}/`;
  const relative = trimmed.replace(/^\/+/, "");
  return new URL(relative, base);
}

/** Coleta UTMs presentes na URL atual da loja (sem mutar window fora do navegador). */
export function getIncomingUtmParams(search?: string): TrackingParams {
  const query =
    typeof search === "string"
      ? search
      : typeof window !== "undefined"
        ? window.location.search
        : "";
  if (!query) return {};
  const params = new URLSearchParams(query);
  const result: TrackingParams = {};
  params.forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_") && value.trim()) {
      result[key] = value.trim();
    }
  });
  return result;
}

/**
 * Monta URL de destino de um produto com UTMs mesclados de forma limpa e dados mínimos do item.
 * Para partner_marketplace usa partnerUrl; para cartpanda_checkout resolve checkoutUrl
 * (incluindo variantCheckoutUrls da variação selecionada).
 */
export function buildProductActionUrl(
  product: Pick<Product, "id" | "slug">,
  options?: {
    variantSelection?: VariantSelection;
    quantity?: number;
    couponCode?: string;
    extraTracking?: TrackingParams;
    /** Prefixo de origem interno (ex.: "pdp", "card", "cart", "hero"). */
    placement?: string;
  },
): string {
  const commerce = getProductCommerce(product.id);
  const rawTarget =
    commerce.fulfillmentType === "partner_marketplace"
      ? commerce.partnerUrl || commerce.checkoutUrl
      : resolveVariantCheckoutUrl(commerce, options?.variantSelection);

  if (!rawTarget) {
    throw new Error(`Produto ${product.id} não possui URL de checkout ou parceiro configurada.`);
  }

  const url = resolveAbsoluteUrl(rawTarget);
  const mergedTracking: TrackingParams = {
    ...commerceConfig.defaultTrackingParams,
    ...commerce.trackingParams,
    ...(commerceConfig.forwardIncomingUtms ? getIncomingUtmParams() : {}),
    ...options?.extraTracking,
  };

  for (const [key, value] of Object.entries(mergedTracking)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      url.searchParams.set(key, String(value).trim());
    }
  }

  url.searchParams.set("utm_content", mergedTracking.utm_content || product.slug);
  if (options?.placement) url.searchParams.set("src", `digitenda_${options.placement}`);
  if (options?.quantity && options.quantity > 0) {
    url.searchParams.set("quantity", String(Math.floor(options.quantity)));
  }
  if (options?.couponCode && commerce.fulfillmentType === "cartpanda_checkout") {
    url.searchParams.set("coupon", options.couponCode.trim().toUpperCase());
  }

  return url.toString();
}

function resolveVariantCheckoutUrl(
  commerce: ProductCommerceConfig,
  selection?: VariantSelection,
): string {
  if (!commerce.variantCheckoutUrls || !selection) return commerce.checkoutUrl;
  const map = commerce.variantCheckoutUrls;
  const composite = buildVariantKey(selection);
  if (composite && map[composite]) return map[composite];

  for (const groupId of Object.keys(selection)) {
    const optId = selection[groupId];
    const groupOptKey = `${groupId}=${optId}`;
    if (map[groupOptKey]) return map[groupOptKey];
  }
  for (const optId of Object.values(selection)) {
    if (map[optId]) return map[optId];
  }
  return commerce.checkoutUrl;
}

export interface CheckoutGroup {
  checkoutUrl: string;
  entries: Array<{
    productId: string;
    slug: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    variantLabel: string;
  }>;
  subtotal: number;
}

export interface CartCheckoutPlan {
  provider: "cartpanda";
  /** Grupos de itens Cartpanda que compartilham o mesmo link de checkout. */
  checkoutGroups: CheckoutGroup[];
  /** Itens de redirecionamento explícito para marketplace parceiro (nunca misturados ao grupo Cartpanda). */
  partnerItems: Array<{
    item: CartItem;
    product: Product;
    actionUrl: string;
  }>;
  /** Quando configurado cartPermalinkUrl e houver múltiplos grupos, URL única de carrinho. */
  unifiedCartUrl: string | null;
}

/**
 * Planeja o envio do carrinho ao checkout externo:
 * - separa Cartpanda de marketplaces parceiros;
 * - agrupa itens pela URL base de checkout efetiva (após resolver variação);
 * - anexa itens e UTMs limpos a cada URL de destino.
 */
export function planCartCheckout(
  items: CartItem[],
  catalog: Product[],
  options?: {
    couponCode?: string;
    extraTracking?: TrackingParams;
    cartPermalinkUrl?: string;
  },
): CartCheckoutPlan {
  const catalogById = new Map(catalog.map((p) => [p.id, p]));
  const checkoutGroupsMap = new Map<
    string,
    CheckoutGroup & { trackingParams: TrackingParams }
  >();
  const partnerItems: CartCheckoutPlan["partnerItems"] = [];

  for (const item of items) {
    const product = catalogById.get(item.productId);
    if (!product) continue;
    const commerce = getProductCommerce(item.productId);

    if (commerce.fulfillmentType === "partner_marketplace") {
      if (!commerce.partnerUrl) continue;
      partnerItems.push({
        item,
        product,
        actionUrl: buildProductActionUrl(product, {
          variantSelection: item.variantSelection,
          quantity: item.quantity,
          placement: "cart_partner",
          extraTracking: options?.extraTracking,
        }),
      });
      continue;
    }

    if (!commerce.checkoutUrl && !commerce.variantCheckoutUrls) continue;

    // Chave de agrupamento: URL final sem query para identificar a mesma oferta Checkout Cartpanda.
    const rawResolved = resolveVariantCheckoutUrl(commerce, item.variantSelection);
    const baseUrl = resolveAbsoluteUrl(rawResolved);
    const groupKey = `${baseUrl.origin}${baseUrl.pathname}`;

    const lineTotal = item.unitPrice * item.quantity;
    const existing = checkoutGroupsMap.get(groupKey);
    if (existing) {
      existing.entries.push({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal,
        variantLabel: item.variantLabel,
      });
      existing.subtotal += lineTotal;
    } else {
      checkoutGroupsMap.set(groupKey, {
        checkoutUrl: rawResolved,
        trackingParams: commerce.trackingParams,
        entries: [
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal,
            variantLabel: item.variantLabel,
          },
        ],
        subtotal: lineTotal,
      });
    }
  }

  const checkoutGroups = Array.from(checkoutGroupsMap.values()).map((group) => {
    const url = resolveAbsoluteUrl(group.checkoutUrl);
    const tracking: TrackingParams = {
      ...commerceConfig.defaultTrackingParams,
      ...group.trackingParams,
      ...(commerceConfig.forwardIncomingUtms ? getIncomingUtmParams() : {}),
      utm_content: `cart_${group.entries.map((e) => e.slug).join("-").slice(0, 90)}`,
      ...options?.extraTracking,
    };
    for (const [k, v] of Object.entries(tracking)) {
      if (v !== undefined && String(v).trim() !== "") url.searchParams.set(k, String(v));
    }

    const totalQty = group.entries.reduce((sum, e) => sum + e.quantity, 0);
    const compactItems = group.entries.map((e) => `${e.slug}:${e.quantity}`).join(",");
    url.searchParams.set("src", "digitenda_cart");
    url.searchParams.set("items", compactItems);
    if (group.entries.length === 1) {
      url.searchParams.set("quantity", String(totalQty));
    }
    if (options?.couponCode) {
      url.searchParams.set("coupon", options.couponCode.trim().toUpperCase());
    }

    return {
      checkoutUrl: url.toString(),
      entries: group.entries,
      subtotal: group.subtotal,
    };
  });

  const permalink = (options?.cartPermalinkUrl ?? commerceConfig.cartPermalinkUrl).trim();
  let unifiedCartUrl: string | null = null;
  if (permalink && checkoutGroups.length > 1) {
    const url = resolveAbsoluteUrl(permalink);
    url.searchParams.set("utm_source", "digitenda");
    url.searchParams.set("utm_medium", "curadoria_site");
    url.searchParams.set("utm_campaign", "cart_permalink");
    url.searchParams.set(
      "items",
      checkoutGroups
        .flatMap((g) => g.entries)
        .map((e) => `${e.slug}:${e.quantity}`)
        .join(","),
    );
    if (options?.couponCode) url.searchParams.set("coupon", options.couponCode);
    unifiedCartUrl = url.toString();
  }

  return {
    provider: commerceConfig.checkoutProvider,
    checkoutGroups,
    partnerItems,
    unifiedCartUrl,
  };
}
