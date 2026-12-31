import type { CouponConfig } from "../config/commerce";
import { roundCurrency } from "./format";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function isValidEmail(rawEmail: string): boolean {
  const email = rawEmail.trim();
  if (!email || email.length > 254 || /\s/.test(email)) return false;
  if (email.includes("..")) return false;
  return EMAIL_REGEX.test(email);
}

export type CouponValidationResult =
  | { status: "empty"; message: string; discount: number; code?: undefined }
  | { status: "invalid"; message: string; discount: number; code?: undefined }
  | {
      status: "below_minimum";
      message: string;
      discount: number;
      code?: undefined;
    }
  | { status: "applied"; message: string; discount: number; code: string };

export function validateCoupon(
  rawCode: string,
  subtotal: number,
  coupons: readonly CouponConfig[],
): CouponValidationResult {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return {
      status: "empty",
      message: "Digite um código de cupom para aplicar.",
      discount: 0,
    };
  }

  const coupon = coupons.find((c) => c.code.toUpperCase() === code);
  if (!coupon) {
    return {
      status: "invalid",
      message: "Cupom não encontrado ou inválido. Confira o código e tente novamente.",
      discount: 0,
    };
  }

  if (subtotal < coupon.minSubtotal) {
    return {
      status: "below_minimum",
      message: `O cupom ${code} exige subtotal mínimo de ${formatCurrencySafe(coupon.minSubtotal)}.`,
      discount: 0,
    };
  }

  const discount =
    coupon.type === "percent"
      ? roundCurrency(subtotal * (coupon.value / 100))
      : roundCurrency(Math.min(coupon.value, subtotal));

  return {
    status: "applied",
    code: coupon.code,
    discount: Math.min(roundCurrency(subtotal), discount),
    message: `${coupon.label} — cupom ${coupon.code} aplicado à estimativa do carrinho.`,
  };
}

function formatCurrencySafe(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
