import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { toggleFav } from "../Store/Slices/FavSlice";

export const useWishlist = (product) => {
  const dispatch = useDispatch();
  const isFav = useSelector((data) =>
    data.MyFav.favproducts.some((item) => item.productId === product?.productId)
  );

  const toggle = async () => {
    if (!product) return;
    try {
      await dispatch(toggleFav(product)).unwrap();
      toast.success(isFav ? "Removed from wishlist" : "Added to wishlist");
    } catch {
      toast.error("Failed to update wishlist");
    }
  };

  return { isFav, toggle };
};
