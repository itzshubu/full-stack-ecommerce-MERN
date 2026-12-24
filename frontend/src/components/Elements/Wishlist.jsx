import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaRegHeart } from "react-icons/fa";
import ProductCard from "../producttemp";
import ProductGrid from "../ProductGrid";
import Breadcrumb from "../ui/Breadcrumb";
import ProductGridSkeleton from "../ui/ProductGridSkeleton";

const Wishlist = () => {
  const { favproducts, status } = useSelector((data) => data.MyFav);
  const isLoading = status === "loading" || status === "idle";

  return (
    <div className="page pb-12">
      <Breadcrumb items={[{ label: "Wishlist" }]} />
      <h1 className="section-title mb-5">Your wishlist</h1>

      {favproducts.length > 0 ? (
        <ProductGrid>
          {favproducts.map((item) => (
            <ProductCard key={item.productId} item={item} />
          ))}
        </ProductGrid>
      ) : isLoading ? (
        <ProductGridSkeleton count={5} />
      ) : (
        <div className="surface px-6 py-14 text-center">
          <FaRegHeart className="mx-auto mb-4 text-4xl text-gray-400" />
          <p className="text-lg font-semibold">
            {status === "failed" ? "Your wishlist could not be loaded" : "Your wishlist is empty"}
          </p>
          <p className="section-text mb-6">
            {status === "failed"
              ? "Check your connection and refresh the page."
              : "Tap the heart on a product to save it for later."}
          </p>
          <Link to="/explore" className="btn1 inline-block">Explore products</Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
