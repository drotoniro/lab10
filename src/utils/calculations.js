export const DISCOUNT_THRESHOLD = 100000;
export const DISCOUNT_RATE = 0.1;
export const VAT_RATE = 0.2;
export const VALID_PROMO_CODE = 'CORE10';

export function calculateCartTotals(items, promoCode = '') {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const normalizedPromo = promoCode.trim().toUpperCase();
  const hasPromoDiscount = normalizedPromo === VALID_PROMO_CODE;
  const hasThresholdDiscount = subtotal >= DISCOUNT_THRESHOLD;

  const discountRate = subtotal > 0 && (hasPromoDiscount || hasThresholdDiscount) ? DISCOUNT_RATE : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discountAmount;
  const vatAmount = Math.round(afterDiscount * VAT_RATE);
  const total = afterDiscount + vatAmount;

  return {
    subtotal,
    discountRate,
    discountAmount,
    vatRate: VAT_RATE,
    vatAmount,
    total,
    discountReason: hasPromoDiscount
      ? 'Промокод CORE10 (10%)'
      : hasThresholdDiscount
        ? 'Скидка от 100 000 ₽ (10%)'
        : '',
  };
}
