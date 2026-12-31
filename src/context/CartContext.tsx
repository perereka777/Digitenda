import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { CartItem, Product, VariantSelection } from "../types";
import { commerceConfig, buildVariantKey, getProductCommerce } from "../config/commerce";
import {
  getEffectiveUnitPrice,
  getVariantLabel,
} from "../utils/format";
import { roundCurrency } from "../utils/format";
import { validateCoupon } from "../utils/validation";
import type { CouponValidationResult } from "../utils/validation";
import { useCatalog } from "./CatalogContext";

const CART_STORAGE_KEY = "digitenda:cart:v1";
const COUPON_STORAGE_KEY = "digitenda:coupon:v1";
export const MAX_QTY_PER_LINE = 10;

interface AddItemOptions {
  quantity?: number;
  variantSelection?: VariantSelection;
  openDrawer?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  estimatedSavings: number;
  discountAmount: number;
  totalEstimated: number;
  couponCode: string | null;
  couponValidation: CouponValidationResult | null;
  applyCoupon: (rawCode: string) => CouponValidationResult;
  removeCoupon: () => void;
  addItem: (product: Product, options?: AddItemOptions) => void;
  updateQuantity: (productId: string, variantKey: string, quantity: number) => void;
  removeItem: (productId: string, variantKey: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  getLineUnitPrice: (item: CartItem) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function isValidCartItem(raw: unknown): raw is CartItem {
  if (!raw || typeof raw !== "object") return false;
  const item = raw as Record<string, unknown>;
  return (
    typeof item.productId === "string" &&
    typeof item.variantKey === "string" &&
    typeof item.variantLabel === "string" &&
    typeof item.quantity === "number" &&
    Number.isFinite(item.quantity) &&
    item.quantity > 0 &&
    typeof item.unitPrice === "number" &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0 &&
    typeof item.variantSelection === "object" &&
    item.variantSelection !== null
  );
}

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem).map((item) => ({
      ...item,
      quantity: Math.min(MAX_QTY_PER_LINE, Math.floor(item.quantity)),
      variantSelection: { ...item.variantSelection },
    }));
  } catch {
    return [];
  }
}

function readInitialCoupon(): string | null {
  try {
    const raw = window.localStorage.getItem(COUPON_STORAGE_KEY);
    return raw && raw.trim() ? raw.trim().toUpperCase() : null;
  } catch {
    return null;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products: catalog } = useCatalog();
  const [items, setItems] = useState<CartItem[]>(readInitialCart);
  const [couponCode, setCouponCode] = useState<string | null>(readInitialCoupon);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignora falha de storage mantendo estado em memória
    }
  }, [items]);

  useEffect(() => {
    try {
      if (couponCode) {
        window.localStorage.setItem(COUPON_STORAGE_KEY, couponCode);
      } else {
        window.localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // ignora falha de storage
    }
  }, [couponCode]);

  const catalogById = useMemo(
    () => new Map(catalog.map((p) => [p.id, p])),
    [catalog],
  );

  const getLineUnitPrice = useCallback(
    (item: CartItem) => {
      const product = catalogById.get(item.productId);
      if (!product) return item.unitPrice;
      return getEffectiveUnitPrice(product, item.variantSelection);
    },
    [catalogById],
  );

  // Subtotal elegível a cupom Cartpanda: itens de marketplace parceiro são pagos fora da Cartpanda.
  const cartpandaSubtotal = useMemo(() => {
    let sub = 0;
    for (const item of items) {
      if (getProductCommerce(item.productId).fulfillmentType === "cartpanda_checkout") {
        sub += getLineUnitPrice(item) * item.quantity;
      }
    }
    return roundCurrency(sub);
  }, [items, getLineUnitPrice]);

  const { subtotal, estimatedSavings, totalItems } = useMemo(() => {
    let sub = 0;
    let savings = 0;
    let count = 0;
    for (const item of items) {
      const unitPrice = getLineUnitPrice(item);
      sub += unitPrice * item.quantity;
      count += item.quantity;
      const product = catalogById.get(item.productId);
      const compare = product?.compareAtPrice;
      if (compare && compare > unitPrice) {
        savings += (compare - unitPrice) * item.quantity;
      }
    }
    return {
      subtotal: roundCurrency(sub),
      estimatedSavings: roundCurrency(savings),
      totalItems: count,
    };
  }, [items, getLineUnitPrice, catalogById]);

  const couponValidation = useMemo<CouponValidationResult | null>(() => {
    if (!couponCode) return null;
    return validateCoupon(couponCode, cartpandaSubtotal, commerceConfig.coupons);
  }, [couponCode, cartpandaSubtotal]);

  const discountAmount = couponValidation?.status === "applied" ? couponValidation.discount : 0;
  const totalEstimated = roundCurrency(Math.max(0, subtotal - discountAmount));

  const applyCoupon = useCallback(
    (rawCode: string): CouponValidationResult => {
      const result = validateCoupon(rawCode, cartpandaSubtotal, commerceConfig.coupons);
      if (result.status === "applied") {
        setCouponCode(result.code);
      } else {
        setCouponCode(null);
      }
      return result;
    },
    [cartpandaSubtotal],
  );

  const removeCoupon = useCallback(() => setCouponCode(null), []);

  const addItem = useCallback(
    (product: Product, options?: AddItemOptions) => {
      if (product.stockStatus === "out_of_stock") return;
      const selection = options?.variantSelection ?? {};
      const variantKey = buildVariantKey(selection);
      const variantLabel = getVariantLabel(product, selection);
      const unitPrice = roundCurrency(getEffectiveUnitPrice(product, selection));
      const quantity = Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(options?.quantity ?? 1)));

      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.variantKey === variantKey,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: Math.min(MAX_QTY_PER_LINE, next[idx].quantity + quantity),
            unitPrice,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantKey,
            variantSelection: { ...selection },
            variantLabel,
            quantity,
            unitPrice,
            addedAt: Date.now(),
          },
        ];
      });

      if (options?.openDrawer) setIsCartOpen(true);
    },
    [],
  );

  const updateQuantity = useCallback(
    (productId: string, variantKey: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) =>
          prev.filter((i) => !(i.productId === productId && i.variantKey === variantKey)),
        );
        return;
      }
      const clamped = Math.min(MAX_QTY_PER_LINE, Math.floor(quantity));
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.variantKey === variantKey
            ? { ...i, quantity: clamped }
            : i,
        ),
      );
    },
    [],
  );

  const removeItem = useCallback((productId: string, variantKey: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantKey === variantKey)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode(null);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      estimatedSavings,
      discountAmount,
      totalEstimated,
      couponCode,
      couponValidation,
      applyCoupon,
      removeCoupon,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      getLineUnitPrice,
    }),
    [
      items,
      totalItems,
      subtotal,
      estimatedSavings,
      discountAmount,
      totalEstimated,
      couponCode,
      couponValidation,
      applyCoupon,
      removeCoupon,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      getLineUnitPrice,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
