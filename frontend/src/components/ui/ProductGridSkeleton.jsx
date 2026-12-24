import ProductGrid from "../ProductGrid";

const ProductGridSkeleton = ({ count = 10 }) => (
  <div role="status" aria-label="Loading products">
    <ProductGrid>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="surface animate-pulse p-3">
          <div className="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800" />
          <div className="mt-3 h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="mt-2 h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
          <div className="mt-4 h-5 w-1/3 rounded bg-gray-200 dark:bg-gray-800" />
        </div>
      ))}
    </ProductGrid>
  </div>
);

export default ProductGridSkeleton;
