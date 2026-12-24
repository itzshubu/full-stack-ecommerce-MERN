// Keep in sync with frontend/src/utils/pricing.js. The server's numbers are final.
const DISCOUNT_RATE = 0.1;
const DELIVERY_FEE = 2;

const toCents = (amount) => Math.round((Number(amount) || 0) * 100);

/** Price the customer pays for one unit, in cents */
const saleCents = (price) => Math.round(toCents(price) * (1 - DISCOUNT_RATE));

/** items: [{ price, quantity }] */
const calculateTotals = (items) => {
  const subtotal = items.reduce((sum, i) => sum + toCents(i.price) * i.quantity, 0);
  const discounted = items.reduce((sum, i) => sum + saleCents(i.price) * i.quantity, 0);
  const delivery = items.length > 0 ? DELIVERY_FEE * 100 : 0;

  return {
    subtotal: subtotal / 100,
    discount: (subtotal - discounted) / 100,
    delivery: delivery / 100,
    total: (discounted + delivery) / 100,
  };
};

const salePrice = (price) => saleCents(price) / 100;

module.exports = { calculateTotals, salePrice };
