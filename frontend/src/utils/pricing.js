// Keep in sync with backend/utils/pricing.js. The server's numbers are final.
export const DISCOUNT_RATE = 0.1;
export const DELIVERY_FEE = 2;

const toCents = (amount) => Math.round((Number(amount) || 0) * 100);
const saleCents = (price) => Math.round(toCents(price) * (1 - DISCOUNT_RATE));

export const discountLabel = `${Math.round(DISCOUNT_RATE * 100)}%`;

export const formatPrice = (amount) => `$${(Number(amount) || 0).toFixed(2)}`;

/** Price the customer pays for one unit after the discount */
export const salePrice = (price) => saleCents(price) / 100;

export const calculateTotals = (cart) => {
  const quantity = (item) => item.quentity || 1;
  const subtotal = cart.reduce((sum, i) => sum + toCents(i.price) * quantity(i), 0);
  const discounted = cart.reduce((sum, i) => sum + saleCents(i.price) * quantity(i), 0);
  const delivery = cart.length > 0 ? DELIVERY_FEE * 100 : 0;

  return {
    subtotal: subtotal / 100,
    discount: (subtotal - discounted) / 100,
    delivery: delivery / 100,
    total: (discounted + delivery) / 100,
  };
};
