import { Link, useLocation } from "react-router-dom";
import { MdCheckCircle, MdOutlineReceiptLong } from "react-icons/md";
import { useOrders } from "../../hooks/useOrders";
import { formatPrice } from "../../utils/pricing";
import Breadcrumb from "../ui/Breadcrumb";
import ProductImage from "../ui/ProductImage";

const statusStyles = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  shipped: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  delivered: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  cancelled: "bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

const orderNumber = (id) => `#${id.slice(-8).toUpperCase()}`;

const OrderCard = ({ order }) => {
  const { address } = order;
  return (
    <article className="surface overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-gray-200 px-4 py-3 dark:border-gray-800 sm:px-6">
        <div>
          <h2 className="font-semibold">Order {orderNumber(order._id)}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(order.createdAt)}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[order.status]}`}>
          {order.status}
        </span>
      </header>

      <ul className="divide-y divide-gray-200 px-4 dark:divide-gray-800 sm:px-6">
        {order.items.map((item) => (
          <li key={item.productId} className="flex items-center gap-4 py-3">
            <span className="home-img-frame h-16 w-16 shrink-0 border border-gray-200 dark:border-gray-800">
              <ProductImage src={item.image} alt="" className="h-full w-full object-contain p-1" />
            </span>
            <div className="min-w-0 flex-1">
              <Link to={`/product/${item.productId}`} className="line-clamp-2 font-medium hover:underline">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {item.quantity} × {formatPrice(item.price)}
              </p>
            </div>
            <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>

      <footer className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 px-4 py-4 text-sm dark:border-gray-800 dark:bg-gray-950/40 sm:flex-row sm:justify-between sm:px-6">
        <p className="min-w-0 break-words text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-900 dark:text-white">Deliver to {address.fullName}</span>
          <br />
          {address.street}, {address.city}, {address.state} {address.postalCode}, {address.country}
        </p>
        <p className="shrink-0 sm:text-right">
          <span className="text-lg font-bold">{formatPrice(order.total)}</span>
          <br />
          <span className="text-gray-600 dark:text-gray-400">Cash on delivery</span>
        </p>
      </footer>
    </article>
  );
};

const Orders = () => {
  const { orders, status } = useOrders();
  const placedId = useLocation().state?.placedId;

  return (
    <div className="page max-w-4xl pb-16">
      <Breadcrumb items={[{ label: "My orders" }]} />

      {placedId && (
        <div
          role="status"
          className="mb-6 flex items-center gap-3 rounded-2xl border border-green-300 bg-green-50 p-4 text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-200"
        >
          <MdCheckCircle className="shrink-0 text-3xl text-green-600 dark:text-green-400" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your order is placed</p>
            <p className="text-sm">Order {orderNumber(placedId)}. Pay in cash when it arrives.</p>
          </div>
        </div>
      )}

      <h1 className="section-title mb-5">My orders</h1>

      {status === "loading" && (
        <div role="status" aria-label="Loading orders" className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="surface h-52 animate-pulse" />
          ))}
        </div>
      )}

      {status !== "loading" && orders.length === 0 && (
        <div className="surface px-6 py-14 text-center">
          <MdOutlineReceiptLong className="mx-auto mb-4 text-5xl text-gray-400" />
          <p className="text-lg font-semibold">
            {status === "failed" ? "Your orders could not be loaded" : "No orders yet"}
          </p>
          <p className="section-text mb-6">
            {status === "failed"
              ? "Check your connection and refresh the page."
              : "Orders you place will show up here."}
          </p>
          <Link to="/explore" className="btn1 inline-block">Explore products</Link>
        </div>
      )}

      <div className="space-y-5">
        {orders.map((order) => (
          <OrderCard key={order._id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default Orders;
