import { products as mockProducts } from "../data/products";
import type { Product } from "../types";
import { normalizeSearchText } from "../utils/format";

/**
 * Camada de acesso ao catálogo.
 * - Padrão: dados mockados tipados em src/data/products.ts.
 * - Integração futura: defina VITE_CATALOG_API_URL para ler de CMS / API / endpoint Supabase REST
 *   (ex.: https://SEU-PROJETO.supabase.co/rest/v1/products?select=* — neste caso configure também
 *   os headers de apikey no seu proxy/backend, nunca exponha service_role key no cliente).
 * - Erros HTTP e falhas de rede são propagados para a UI exibir estado de erro real + botão "Tentar novamente".
 */

const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
const API_URL = env.VITE_CATALOG_API_URL?.trim() || "";
const MOCK_LATENCY_MS = 220;

let mockCache: Product[] | null = null;
let inflightMock: Promise<Product[]> | null = null;

export function normalizeProduct(input: Product): Product {
  return {
    ...input,
    price: Number(input.price),
    compareAtPrice:
      input.compareAtPrice !== undefined && input.compareAtPrice !== null
        ? Number(input.compareAtPrice)
        : undefined,
    images: Array.isArray(input.images) ? input.images : [],
    specs: Array.isArray(input.specs) ? input.specs : [],
    highlights: Array.isArray(input.highlights) ? input.highlights : [],
    badges: Array.isArray(input.badges) ? input.badges : [],
    keywords: Array.isArray(input.keywords) ? input.keywords : [],
    maxInstallments: Number(input.maxInstallments) || 1,
    installmentLabel: input.installmentLabel?.trim() || undefined,
  };
}

export async function listProducts(options?: {
  signal?: AbortSignal;
  forceRefresh?: boolean;
}): Promise<Product[]> {
  if (API_URL) {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
    if (!response.ok) {
      throw new Error(`Não foi possível carregar o catálogo (HTTP ${response.status}).`);
    }
    const data = (await response.json()) as Product[] | { products: Product[] };
    const list = Array.isArray(data) ? data : data.products;
    if (!Array.isArray(list)) {
      throw new Error("Formato de catálogo inválido retornado pela API.");
    }
    return list.map(normalizeProduct);
  }

  if (mockCache && !options?.forceRefresh) {
    return mockCache;
  }

  if (!inflightMock || options?.forceRefresh) {
    inflightMock = new Promise<Product[]>((resolve, reject) => {
      const timer = setTimeout(() => {
        mockCache = [...mockProducts];
        inflightMock = null;
        resolve(mockCache);
      }, MOCK_LATENCY_MS);

      if (options?.signal) {
        options.signal.addEventListener(
          "abort",
          () => {
            clearTimeout(timer);
            inflightMock = null;
            reject(new DOMException("Carregamento cancelado", "AbortError"));
          },
          { once: true },
        );
      }
    });
  }

  return inflightMock;
}

export function filterProductsByQuery(items: Product[], rawQuery: string): Product[] {
  const query = normalizeSearchText(rawQuery);
  if (!query) return items;
  const tokens = query.split(" ").filter(Boolean);

  return items.filter((product) => {
    const haystack = normalizeSearchText(
      [
        product.name,
        product.shortDescription,
        product.sku,
        ...product.keywords,
      ].join(" "),
    );
    return tokens.every((token) => haystack.includes(token));
  });
}

export function getProductBySlugSync(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}
