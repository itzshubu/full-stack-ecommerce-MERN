import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MdOutlinePayments } from "react-icons/md";
import apiClient from "../../config/apiClient.js";
import { clearCart, fetchCart } from "../../Store/Slices/CartSlice";
import { useOrders } from "../../hooks/useOrders";
import { calculateTotals, formatPrice, salePrice } from "../../utils/pricing";
import Breadcrumb from "../ui/Breadcrumb";
import FormField from "../ui/FormField";
import LoadingButton from "../ui/LoadingButton";
import PriceSummary from "../ui/PriceSummary";
import ProductImage from "../ui/ProductImage";

const required = (label) => ({
  validate: (value) => Boolean(value?.trim()) || `${label} is required`,
  maxLength: { value: 200, message: "This is too long" },
});

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((data) => data.MyAuth);
  const { cartProducts, status } = useSelector((data) => data.MyCart);
  const { orders } = useOrders();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({ defaultValues: { fullName: user?.fullName || "", country: "India" } });

  // Start from the address used last time, unless the customer is already typing
  const lastAddress = orders[0]?.address;
  useEffect(() => {
    if (lastAddress && !isDirty) reset(lastAddress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastAddress]);

  const totals = calculateTotals(cartProducts);

  const placeOrder = async (address) => {
    try {
      const { data } = await apiClient.post("/user/orders", {
        address,
        expectedTotal: totals.total,
      });
      navigate("/orders", { replace: true, state: { placedId: data.order._id } });
      dispatch(clearCart());
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not place the order. Please try again.");
      if (error.response?.status === 409) dispatch(fetchCart());
    }
  };

  if (cartProducts.length === 0) {
    const isLoading = status === "loading" || status === "idle";
    return (
      <div className="page max-w-6xl pb-16">
        <Breadcrumb items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        {isLoading ? (
          <div role="status" aria-label="Loading checkout" className="surface h-72 animate-pulse" />
        ) : (
          <div className="surface px-6 py-14 text-center">
            <p className="text-lg font-semibold">There is nothing to check out</p>
            <p className="section-text mb-6">Add a product to your cart first.</p>
            <Link to="/explore" className="btn1 inline-block">Explore products</Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page max-w-6xl pb-16">
      <Breadcrumb items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <h1 className="section-title mb-5">Checkout</h1>

      <form
        onSubmit={handleSubmit(placeOrder)}
        noValidate
        className="flex flex-col gap-6 lg:flex-row lg:items-start"
      >
        <div className="space-y-6 lg:w-2/3">
          <section className="surface p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-bold">Delivery address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Full name"
                autoComplete="name"
                error={errors.fullName}
                {...register("fullName", required("Full name"))}
              />
              <FormField
                label="Phone number"
                type="tel"
                autoComplete="tel"
                error={errors.phone}
                {...register("phone", {
                  required: "Phone number is required",
                  validate: (value) => {
                    const digits = value.replace(/[\s()+-]/g, "");
                    return /^\d{10,15}$/.test(digits) || "Enter a valid phone number";
                  },
                })}
              />
              <FormField
                label="House number and street"
                autoComplete="street-address"
                className="sm:col-span-2"
                error={errors.street}
                {...register("street", required("Street"))}
              />
              <FormField
                label="City"
                autoComplete="address-level2"
                error={errors.city}
                {...register("city", required("City"))}
              />
              <FormField
                label="State"
                autoComplete="address-level1"
                error={errors.state}
                {...register("state", required("State"))}
              />
              <FormField
                label="PIN / postal code"
                autoComplete="postal-code"
                error={errors.postalCode}
                {...register("postalCode", {
                  required: "Postal code is required",
                  pattern: { value: /^[A-Za-z0-9 -]{3,10}$/, message: "Enter a valid postal code" },
                })}
              />
              <FormField
                label="Country"
                autoComplete="country-name"
                error={errors.country}
                {...register("country", required("Country"))}
              />
            </div>
          </section>

          <section className="surface p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-bold">Payment</h2>
            <div className="flex items-center gap-4 rounded-xl border border-blue-600 bg-blue-50 p-4 dark:border-blue-400 dark:bg-blue-950/40">
              <MdOutlinePayments className="textmainColor shrink-0 text-2xl" aria-hidden="true" />
              <div>
                <p className="font-semibold">Cash on delivery</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Pay {formatPrice(totals.total)} when your order arrives.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="surface p-5 sm:p-6 lg:sticky lg:top-32 lg:w-1/3">
          <h2 className="mb-4 text-lg font-bold">Your order</h2>
          <ul className="mb-5 space-y-3">
            {cartProducts.map((item) => (
              <li key={item.productId} className="flex items-center gap-3 text-sm">
                <span className="home-img-frame h-12 w-12 shrink-0 border border-gray-200 dark:border-gray-800">
                  <ProductImage src={item.image} alt="" className="h-full w-full object-contain p-1" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 font-medium">{item.name}</span>
                  <span className="text-gray-500 dark:text-gray-400">Qty {item.quentity}</span>
                </span>
                <span className="font-semibold">
                  {formatPrice(salePrice(item.price) * item.quentity)}
                </span>
              </li>
            ))}
          </ul>
          <PriceSummary {...totals} />
          <LoadingButton type="submit" loading={isSubmitting} className="mt-6 w-full py-3">
            {isSubmitting ? "Placing order..." : "Place order"}
          </LoadingButton>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
