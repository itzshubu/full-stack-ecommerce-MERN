import { useMemo } from "react";
import { NavLink, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Producttemp from "./producttemp";
import ProductGrid from "./ProductGrid";
import Breadcrumb from "./ui/Breadcrumb";
import ProductGridSkeleton from "./ui/ProductGridSkeleton";
import { decodeSearchQuery, filterProductsBySearch } from "../utils/search";

const Searchcompo = () => {
  const { searchtext } = useParams();
  const query = decodeSearchQuery(searchtext);
  const { products, status } = useSelector((data) => data.MyProducts);

  const results = useMemo(
    () => filterProductsBySearch(products, query),
    [products, query]
  );

  return (
    <div className="page pb-12">
      <Breadcrumb items={[{ label: query ? `Search: ${query}` : "Search" }]} />

      <div>
        {status === "loading" && (
          <ProductGridSkeleton />
        )}

        {status !== "loading" && !query && (
          <div className="surface px-6 py-12 text-center">
            <p className="text-gray-600 dark:text-gray-300">
              Use the search bar in the header to find products.
            </p>
          </div>
        )}

        {status !== "loading" && query && results.length === 0 && (
          <div className="surface px-6 py-12 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              No products found for &quot;{query}&quot;
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Try different keywords like shirt, electronics, grocery, or rice.
            </p>
            <NavLink to="/categories/all" className="btn1 inline-block">
              Browse All Products
            </NavLink>
          </div>
        )}

        {status !== "loading" && results.length > 0 && (
          <>
            <h1 className="section-title mb-5 break-words">
              {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
            </h1>
            <ProductGrid>
              {results.map((item) => (
                <Producttemp key={item.productId} item={item} />
              ))}
            </ProductGrid>
          </>
        )}
      </div>
    </div>
  );
};

export default Searchcompo;
