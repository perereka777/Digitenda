import type { CategoryId, Product, SortOption } from "../types";
import { filterProductsByQuery } from "../services/catalogService";
import { getDiscountPercent, getEffectiveUnitPrice } from "./format";

export interface CatalogFilterState {
  categoryId: CategoryId | "";
  query: string;
  maxPrice: number | null;
  sort: SortOption;
  onlyNew: boolean;
  onlyOffers: boolean;
}

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "relevancia", label: "Relevância da curadoria" },
  { value: "mais-vendidos", label: "Mais vendidos" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "maior-desconto", label: "Maior desconto" },
  { value: "novidades", label: "Novidades primeiro" },
  { value: "melhor-avaliados", label: "Melhor avaliados" },
];

export function isSortOption(value: string | null): value is SortOption {
  return SORT_OPTIONS.some((opt) => opt.value === value);
}

export function applyCatalogFilters(
  items: Product[],
  filters: CatalogFilterState,
): Product[] {
  let result = filterProductsByQuery(items, filters.query);

  if (filters.categoryId) {
    result = result.filter((p) => p.categoryId === filters.categoryId);
  }
  if (filters.onlyNew) {
    result = result.filter((p) => p.isNew);
  }
  if (filters.onlyOffers) {
    result = result.filter((p) => getDiscountPercent(p.price, p.compareAtPrice) > 0);
  }
  if (filters.maxPrice !== null && Number.isFinite(filters.maxPrice)) {
    result = result.filter(
      (p) =>
        getEffectiveUnitPrice(p, getCheapestSelection(p)) <= (filters.maxPrice ?? 0),
    );
  }

  return sortProducts(result, filters.sort);
}

function getCheapestSelection(product: Product) {
  if (!product.variantGroups?.length) return undefined;
  const selection: Record<string, string> = {};
  for (const group of product.variantGroups) {
    let best = group.options[0];
    for (const opt of group.options) {
      if ((opt.price ?? product.price) < (best?.price ?? product.price)) {
        best = opt;
      }
    }
    if (best) selection[group.id] = best.id;
  }
  return selection;
}

export function sortProducts(items: Product[], sort: SortOption): Product[] {
  const copy = [...items];
  switch (sort) {
    case "menor-preco":
      return copy.sort(
        (a, b) =>
          getEffectiveUnitPrice(a, getCheapestSelection(a)) -
          getEffectiveUnitPrice(b, getCheapestSelection(b)),
      );
    case "maior-preco":
      return copy.sort(
        (a, b) =>
          getEffectiveUnitPrice(b, getCheapestSelection(b)) -
          getEffectiveUnitPrice(a, getCheapestSelection(a)),
      );
    case "maior-desconto":
      return copy.sort(
        (a, b) =>
          getDiscountPercent(b.price, b.compareAtPrice) -
          getDiscountPercent(a.price, a.compareAtPrice),
      );
    case "mais-vendidos":
      return copy.sort((a, b) => {
        const aBest = a.badges.includes("mais-vendido") ? 1 : 0;
        const bBest = b.badges.includes("mais-vendido") ? 1 : 0;
        if (aBest !== bBest) return bBest - aBest;
        return b.reviewCount - a.reviewCount;
      });
    case "novidades":
      return copy.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.reviewCount - a.reviewCount);
    case "melhor-avaliados":
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "relevancia":
    default:
      return copy.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return b.reviewCount - a.reviewCount;
      });
  }
}
