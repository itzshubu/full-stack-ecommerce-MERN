import { discountLabel, formatPrice } from "../../utils/pricing";

const PriceSummary = ({ subtotal, discount, delivery, total }) => (
  <dl className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
    <div className="flex justify-between">
      <dt>Price</dt>
      <dd className="font-semibold text-gray-800 dark:text-gray-200">{formatPrice(subtotal)}</dd>
    </div>
    <div className="flex justify-between">
      <dt>Discount ({discountLabel})</dt>
      <dd className="font-semibold text-green-700 dark:text-green-400">-{formatPrice(discount)}</dd>
    </div>
    <div className="flex justify-between">
      <dt>Delivery</dt>
      <dd className="font-semibold text-gray-800 dark:text-gray-200">{formatPrice(delivery)}</dd>
    </div>
    <div className="flex justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900 dark:border-gray-700 dark:text-white">
      <dt>Total</dt>
      <dd>{formatPrice(total)}</dd>
    </div>
  </dl>
);

export default PriceSummary;
