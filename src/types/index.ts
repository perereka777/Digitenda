export type CategoryId = "casa-organizacao" | "tech-acessorios" | "dia-a-dia";

export type FulfillmentType = "cartpanda_checkout" | "partner_marketplace";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  colorHex?: string;
  /** Substitui o preço base quando esta opção está selecionada (opcional). */
  price?: number;
}

export interface ProductVariantGroup {
  id: string;
  name: string;
  options: ProductVariantOption[];
}

/** Ex.: { cor: "preto", tamanho: "unico" } */
export type VariantSelection = Record<string, string>;

export interface ProductSpec {
  label: string;
  value: string;
}

export type ProductBadgeKind = "curadoria" | "mais-vendido";

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  categoryId: CategoryId;
  /** Preço à vista em BRL (PIX / à vista). */
  price: number;
  /** Preço "de" para referência de desconto e economia estimada. */
  compareAtPrice?: number;
  maxInstallments: number;
  /** Texto de parcelamento exibido no anúncio de origem (ex.: "4x de R$ 29,72 sem juros"). */
  installmentLabel?: string;
  images: ProductImage[];
  badges: ProductBadgeKind[];
  isNew: boolean;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  variantGroups?: ProductVariantGroup[];
  specs: ProductSpec[];
  curationNote: string;
  shippingEstimate: string;
  /** Nome de exibição do marketplace parceiro (usado apenas se fulfillmentType = partner_marketplace). */
  partnerLabel?: string;
  keywords: string[];
}

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CartItem {
  productId: string;
  /** Chave canônica da combinação de variantes (ex.: "cor=preto|tamanho=p"), "" quando sem variação. */
  variantKey: string;
  variantSelection: VariantSelection;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  addedAt: number;
}

export interface ReviewSample {
  id: string;
  authorName: string;
  rating: number;
  purchasedCategory: CategoryId;
  productContext: string;
  comment: string;
  dateLabel: string;
  /** Mantido true até substituir por avaliações reais de clientes no lançamento. */
  isIllustrativeSample: boolean;
}

export type SortOption =
  | "relevancia"
  | "mais-vendidos"
  | "menor-preco"
  | "maior-preco"
  | "maior-desconto"
  | "novidades"
  | "melhor-avaliados";
