import type { Product, VariantSelection } from "../types";

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatBRL(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return brlFormatter.format(safe);
}

export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Percentual inteiro de desconto (ex.: 15 -> "-15%"). Retorna 0 quando não há desconto real. */
export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price || price <= 0) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getInstallmentInfo(
  price: number,
  maxInstallments: number,
): { count: number; amount: number; label: string } {
  const count = Math.max(1, Math.min(Math.floor(maxInstallments) || 1, 12));
  const amount = roundCurrency(price / count);
  const label =
    count > 1
      ? `${count}x de ${formatBRL(amount)} sem juros`
      : formatBRL(price);
  return { count, amount, label };
}

/** Parcelamento fiel ao anúncio de origem; quando ausente, calcula a partir do preço. */
export function getInstallmentDisplay(
  product: Pick<Product, "installmentLabel" | "maxInstallments">,
  price: number,
): string {
  const label = product.installmentLabel?.trim();
  if (label) return label;
  return getInstallmentInfo(price, product.maxInstallments).label;
}

/** Preço unitário efetivo considerando overrides de opção de variação. */
export function getEffectiveUnitPrice(
  product: Pick<Product, "price" | "variantGroups">,
  selection?: VariantSelection,
): number {
  if (product.variantGroups && selection) {
    for (const group of product.variantGroups) {
      const selectedOptionId = selection[group.id];
      if (!selectedOptionId) continue;
      const option = group.options.find((o) => o.id === selectedOptionId);
      if (option && typeof option.price === "number" && Number.isFinite(option.price)) {
        return option.price;
      }
    }
  }
  return product.price;
}

export function getDefaultVariantSelection(product: Product): VariantSelection {
  if (!product.variantGroups?.length) return {};
  const selection: VariantSelection = {};
  for (const group of product.variantGroups) {
    if (group.options.length > 0) {
      selection[group.id] = group.options[0].id;
    }
  }
  return selection;
}

export function getVariantLabel(
  product: Pick<Product, "variantGroups">,
  selection?: VariantSelection,
): string {
  if (!product.variantGroups?.length || !selection) return "";
  const parts: string[] = [];
  for (const group of product.variantGroups) {
    const optId = selection[group.id];
    const option = group.options.find((o) => o.id === optId);
    if (option) parts.push(`${group.name}: ${option.label}`);
  }
  return parts.join(" · ");
}

export function stripDiacritics(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function normalizeSearchText(value: string): string {
  return stripDiacritics(value).toLowerCase().replace(/\s+/g, " ").trim();
}
