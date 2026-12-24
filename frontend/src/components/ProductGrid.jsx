/** Product layout: 2 columns on phones, up to 5 on desktop */
const ProductGrid = ({ children, className = "" }) => (
  <div
    className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 ${className}`}
  >
    {children}
  </div>
);

export default ProductGrid;
