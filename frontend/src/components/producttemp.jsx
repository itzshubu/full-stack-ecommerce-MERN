import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import toast from "react-hot-toast";
import { addToCartApi, selectIsCartPending } from "../Store/Slices/CartSlice";
import { useWishlist } from "../hooks/useWishlist";
import { discountLabel, formatPrice, salePrice } from "../utils/pricing";
import IconLoadingButton from "./ui/IconLoadingButton";
import ProductImage from "./ui/ProductImage";
import Rating from "./ui/Rating";

const ProductCard = ({ item }) => {
  const dispatch = useDispatch();
  const { isFav, toggle: toggleFav } = useWishlist(item);
  const isAddingToCart = useSelector(selectIsCartPending(item.productId, "add"));

  const name = item.name || item.subcategory;

  const addToCart = async () => {
    try {
      await dispatch(addToCartApi({ productId: item.productId, quantity: 1 })).unwrap();
      toast.success("Added to cart");
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  return (
    <article className="surface group relative flex min-w-0 flex-col p-2.5 transition-shadow duration-200 hover:shadow-lg sm:p-3">
      <div className="home-img-frame aspect-square w-full">
        <ProductImage
          src={item.image}
          alt={name}
          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <p className="truncate text-xs text-gray-500 dark:text-gray-400">{item.subcategory}</p>
        <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-5 text-gray-900 dark:text-white">
          {/* after:inset-0 makes the whole card clickable */}
          <Link to={`/product/${item.productId}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {name}
          </Link>
        </h3>
        <Rating value={item.rating} className="mt-1 text-xs" />

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="min-w-0">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              <span className="line-through">{formatPrice(item.price)}</span>
              <span className="ml-1.5 font-semibold text-green-700 dark:text-green-400">-{discountLabel}</span>
            </p>
            <p className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">
              {formatPrice(salePrice(item.price))}
            </p>
          </div>
          <IconLoadingButton
            loading={isAddingToCart}
            onClick={addToCart}
            aria-label={`Add ${name} to cart`}
            title="Add to cart"
            className="relative z-10 h-10 w-10 shrink-0 rounded-lg bg-blue-600 text-xl text-white transition-colors hover:bg-blue-700"
          >
            <MdOutlineShoppingCart />
          </IconLoadingButton>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleFav}
        aria-pressed={isFav}
        aria-label={isFav ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-colors hover:text-red-500 sm:right-4 sm:top-4"
      >
        {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
      </button>
    </article>
  );
};

export default ProductCard;
