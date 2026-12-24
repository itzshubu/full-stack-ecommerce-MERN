import { useSelector, useDispatch } from 'react-redux'
import { NavLink } from 'react-router-dom'
import {
  updateCartQuantity,
  removeFromCartApi,
  addToCartApi,
  selectIsCartPending,
} from "../../Store/Slices/CartSlice"
import IconLoadingButton from "../ui/IconLoadingButton"
import ButtonSpinner from "../ui/ButtonSpinner"
import Breadcrumb from "../ui/Breadcrumb"
import ProductImage from "../ui/ProductImage"
import { MdAdd, MdDeleteOutline, MdOutlineShoppingCart, MdRemove } from "react-icons/md";
import toast from 'react-hot-toast';
import PriceSummary from "../ui/PriceSummary"
import { calculateTotals, formatPrice, salePrice } from "../../utils/pricing"

const Cart = () => {
  const dispatch = useDispatch()
  const { cartProducts, status } = useSelector((data) => data.MyCart)

  return (
    <div className="page max-w-6xl pb-16">
      <Breadcrumb items={[{ label: "Cart" }]} />
      <h1 className="section-title mb-5">Your cart</h1>

      {cartProducts.length === 0 && status === "loading" ? (
        <div role="status" aria-label="Loading cart" className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="surface h-36 animate-pulse bg-gray-200 dark:bg-gray-800" />
          ))}
        </div>
      ) : cartProducts.length === 0 ? (
        <div className="surface px-6 py-14 text-center">
          <MdOutlineShoppingCart className="mx-auto mb-4 text-5xl text-gray-400" />
          <p className="text-lg font-semibold">Your cart is empty</p>
          <p className="section-text mb-6">Add something you like and it will show up here.</p>
          <NavLink to="/explore" className="btn1 inline-block">Continue Shopping</NavLink>
        </div>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="w-full lg:w-2/3 space-y-4">
            {cartProducts.map((item) => (
              <CartItem
                value={item}
                dispatch={dispatch}
                key={item.productId}
              />
            ))}
          </div>
          <div className="surface h-fit p-5 sm:p-6 lg:sticky lg:top-32 lg:w-1/3">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Order Summary
            </h3>
            <PriceSummary {...calculateTotals(cartProducts)} />
            <NavLink to="/checkout" className="btn1 mt-6 block w-full py-3 text-center">
              Proceed to Checkout
            </NavLink>
          </div>
        </div>
      )}
    </div>
  )
}

export const CartItem = ({ value, dispatch }) => {
  const lineTotal = formatPrice(salePrice(value.price) * (value.quentity || 1))
  const isAdding = useSelector(selectIsCartPending(value.productId, "add"))
  const isUpdating = useSelector(selectIsCartPending(value.productId, "update"))
  const isRemoving = useSelector(selectIsCartPending(value.productId, "remove"))
  const itemBusy = isAdding || isUpdating || isRemoving

  const add = async () => {
    try {
      await dispatch(
        addToCartApi({ productId: value.productId, quantity: 1 })
      ).unwrap()
    } catch {
      toast.error("Failed to update cart")
    }
  }

  const remove = async () => {
    if (value.quentity <= 1) return
    try {
      await dispatch(
        updateCartQuantity({
          productId: value.productId,
          quantity: value.quentity - 1,
        })
      ).unwrap()
    } catch {
      toast.error("Failed to update cart")
    }
  }

  const dlt = async () => {
    try {
      await dispatch(removeFromCartApi(value.productId)).unwrap()
      toast.success("Item removed")
    } catch {
      toast.error("Failed to remove item")
    }
  }

  return (
    <div className="surface flex gap-4 p-3 sm:p-4">
      <div className="home-img-frame h-24 w-24 shrink-0 border border-gray-200 dark:border-gray-800 sm:h-32 sm:w-32">
        <ProductImage
          src={value.image}
          alt={value.name || value.title}
          className="h-full w-full object-contain p-2"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h2 className="line-clamp-2 font-semibold text-gray-900 dark:text-white">
            {value.name || value.title}
          </h2>
          <IconLoadingButton
            loading={isRemoving}
            disabled={itemBusy}
            onClick={dlt}
            className="-mr-1 -mt-1 h-10 w-10 shrink-0 rounded-lg text-2xl text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-950 dark:hover:text-red-400"
            aria-label="Remove item"
            title="Remove item"
          >
            <MdDeleteOutline />
          </IconLoadingButton>
        </div>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
          {formatPrice(salePrice(value.price))} each{" "}
          <span className="ml-1 line-through">{formatPrice(value.price)}</span>
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div className="flex h-10 items-center overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700">
            <button
              type="button"
              onClick={remove}
              disabled={itemBusy || value.quentity <= 1}
              aria-label="Decrease quantity"
              className="flex h-full w-10 items-center justify-center text-lg transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-800"
            >
              <MdRemove />
            </button>
            <span className="flex w-9 justify-center font-semibold" aria-live="polite">
              {isAdding || isUpdating ? (
                <ButtonSpinner className="h-4 w-4 text-blue-500" />
              ) : (
                value.quentity
              )}
            </span>
            <button
              type="button"
              onClick={add}
              disabled={itemBusy}
              aria-label="Increase quantity"
              className="flex h-full w-10 items-center justify-center text-lg transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-800"
            >
              <MdAdd />
            </button>
          </div>
          <p className="text-lg font-bold text-gray-900 dark:text-white">{lineTotal}</p>
        </div>
      </div>
    </div>
  );
};

export default Cart
