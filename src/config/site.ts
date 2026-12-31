/**
 * Configuração central da marca e conteúdo institucional da DIGITENDA.
 *
 * Domínio planejado: digitenda.com.br
 * Aviso de pré-lançamento: textos legais e dados cadastrais (CNPJ, razão social, contato)
 * estão em formato editável e DEVEM passar por revisão jurídica e preenchimento real
 * antes da publicação comercial.
 */

export const siteConfig = {
  name: "DIGITENDA",
  domain: "digitenda.com.br",
  url: "https://digitenda.com.br",
  tagline: "Curadoria que simplifica",
  legalReviewNotice:
    "Conteúdo pré-lançamento: textos institucionais e legais sujeitos a revisão jurídica e preenchimento dos dados cadastrais antes do lançamento.",

  brand: {
    wordmark: "DIGITENDA",
    /**
     * Slot para logo customizado (URL de SVG ou caminho em /public).
     * Também configurável por VITE_BRAND_LOGO_URL no .env ou pela prop customSvgUrl de <Logo />.
     * Ex.: "/brand/logo.svg" -> deixe null para usar o "D" geométrico nativo.
     */
    logoSvgUrl:
      (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_BRAND_LOGO_URL?.trim() ||
      "/brand/logo-digitenda-transparent.png",
    /** Slot opcional para colar o código SVG inline diretamente (substitui logoSvgUrl quando preenchido). */
    customSvgMarkup: null as string | null,
    /** Mantém as cores originais do arquivo de logo (recomendado para PNG/JPG colorido). */
    preserveLogoColors: true,
    /** Quando true, a imagem já traz o nome da marca e o wordmark textual é ocultado. */
    logoIsFullLockup: true,
    faviconHref: "/favicon.png",
  },

  topBar: {
    enabled: true,
    dismissible: true,
    message: "Curadoria verificada Digitenda",
    secondaryMessage: "Frete, prazo e parcelamento confirmados na página de compra do marketplace parceiro",
  },

  /** Canais de contato — PLACEHOLDERS EDITÁVEIS (substituir pelos canais oficiais ativos). */
  contact: {
    email: "atendimento@digitenda.com.br",
    supportEmail: "suporte@digitenda.com.br",
    phoneDisplay: "(11) 3000-0000 — placeholder editável",
    whatsappDisplay: "(11) 90000-0000 — placeholder editável",
    hours: "Segunda a sexta, das 9h às 18h (horário de Brasília)",
    cityState: "São Paulo/SP — Brasil",
    /** Campos societários deliberadamente não preenchidos para não simular registro real. */
    legalNamePlaceholder: "DIGITENDA COMÉRCIO LTDA. [razão social a confirmar]",
    cnpjPlaceholder: "CNPJ: [preencher CNPJ antes da publicação]",
    addressPlaceholder: "Endereço comercial: [preencher endereço completo antes da publicação]",
  },

  /** Configuração dos blocos editoriais da Home. */
  home: {
    showOfferTimer: true,
    /** Ofertas encerram no fechamento do dia (sem timer fake que reinicia a cada recarga). */
    offersCutoffLabel: "Condições promocionais válidas até o fim de hoje, ou enquanto durarem os estoques",
    newsletterTitle: "Lista VIP Digitenda",
    newsletterSubtitle:
      "Receba novas curadorias, kits com condição especial e reposições antes da vitrine geral. Sem spam: só envio quando houver seleção que valha seu tempo.",
    hero: {
      eyebrow: "Curadoria independente · digitenda.com.br",
      headline: "Boas escolhas, sem garimpo interminável.",
      subtitle:
        "Selecionamos ofertas reais do Mercado Livre para casa, tecnologia e rotina, com foto, preço, ficha técnica e descrição conferidos no anúncio de origem.",
      primaryCta: { label: "Explorar curadoria", href: "/catalogo" },
      secondaryCta: { label: "Mais vendidos", href: "/catalogo?ordem=mais-vendidos" },
    },
  },

  social: {
    instagramUrl: "",
    tiktokUrl: "",
    youtubeUrl: "",
  },

  seo: {
    defaultTitle: "DIGITENDA — Curadoria prática para casa, tech e dia a dia",
    defaultDescription:
      "Curadoria de ofertas reais do Mercado Livre em Casa & Organização, Tech & Acessórios e Dia a Dia, com foto, preço, descrição e ficha técnica conferidos.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
