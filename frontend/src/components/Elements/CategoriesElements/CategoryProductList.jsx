import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../../producttemp";
import ProductGrid from "../../ProductGrid";
import Breadcrumb from "../../ui/Breadcrumb";
import ProductGridSkeleton from "../../ui/ProductGridSkeleton";

const CategoryProductList = ({ title, mainCategory, subcategory }) => {
  const { products, status } = useSelector((data) => data.MyProducts);
  const isLoading = status === "loading" || status === "idle";

  const filtered = products.filter((item) => {
    if (mainCategory && item.main_category !== mainCategory) return false;
    if (subcategory && item.subcategory !== subcategory) return false;
    return true;
  });

  return (
    <div className="page pb-12">
      <Breadcrumb items={[{ label: title }]} />
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h1 className="section-title">{title}</h1>
        {!isLoading && filtered.length > 0 && (
          <p className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>
        )}
      </div>

      {isLoading && <ProductGridSkeleton />}

      {!isLoading && filtered.length === 0 && (
        <div className="surface px-6 py-14 text-center">
          <p className="font-medium">
            {status === "failed" ? "Products could not be loaded" : "No products here yet"}
          </p>
          <p className="section-text mb-6">
            {status === "failed"
              ? "Check your connection and refresh the page."
              : "Have a look at the rest of the store in the meantime."}
          </p>
          <Link to="/explore" className="btn1 inline-block">Explore products</Link>
        </div>
      )}

      {!isLoading && filtered.length > 0 && (
        <ProductGrid>
          {filtered.map((item) => (
            <ProductCard key={item.productId} item={item} />
          ))}
        </ProductGrid>
      )}
    </div>
  );
};

export default CategoryProductList;
