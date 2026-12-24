import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaStar, FaFire, FaTag, FaBox } from "react-icons/fa6";
import { HiSquares2X2 } from "react-icons/hi2";
import Producttemp from "../producttemp";
import ProductGrid from "../ProductGrid";
import Breadcrumb from "../ui/Breadcrumb";
import ProductGridSkeleton from "../ui/ProductGridSkeleton";
import { amazon } from "../../config/images.js";

const categoryCards = [
  {
    title: "Men's Wear",
    desc: "Shirts, jeans & more",
    to: "/categories/menscloths",
    image: amazon.mensShirt,
  },
  {
    title: "Women's Wear",
    desc: "Dresses & ethnic",
    to: "/categories/womenscloths",
    image: amazon.womensDress,
  },
  {
    title: "Electronics",
    desc: "Gadgets & audio",
    to: "/categories/electronics",
    image: amazon.headphones,
  },
  {
    title: "Jewellery",
    desc: "Rings & bands",
    to: "/categories/jewelery",
    image: "https://m.media-amazon.com/images/I/51Sutvw+pzL._AC_UL480_FMwebp_QL65_.jpg",
  },
  {
    title: "Grocery",
    desc: "Daily essentials",
    to: "/grocery/all",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
    cover: true,
  },
  {
    title: "Fruits",
    desc: "Fresh & organic",
    to: "/fruits",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400",
    cover: true,
  },
];

const filters = [
  { id: "all", label: "All", icon: HiSquares2X2 },
  { id: "featured", label: "Featured", icon: FaFire },
  { id: "trending", label: "Trending", icon: FaStar },
  { id: "deals", label: "Deals", icon: FaTag },
  { id: "new", label: "New", icon: FaBox },
];

const Explore = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const { products, status } = useSelector((data) => data.MyProducts);

  const filteredProducts = useMemo(() => {
    if (!products?.length) return [];

    const featured = products.filter((p) => p.featured === true);
    const hasFeatured = featured.length > 0;

    switch (activeFilter) {
      case "featured":
        return hasFeatured
          ? featured
          : products.filter((p) => p.rating >= 4.5).slice(0, 12);
      case "trending":
        return [...products]
          .filter((p) => p.rating >= 4)
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 12);
      case "deals":
        return products.filter((p) => p.price <= 25).slice(0, 12);
      case "new":
        return [...products]
          .sort((a, b) => b.productId - a.productId)
          .slice(0, 12);
      default:
        return products;
    }
  }, [products, activeFilter]);

  return (
    <div className="page pb-12">
      <Breadcrumb items={[{ label: "Explore" }]} />

      <section className="mainColor mb-10 rounded-2xl p-6 text-white sm:p-10">
        <h1 className="text-3xl font-bold sm:text-4xl">Explore our collection</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-50 sm:text-base">
          Browse trending picks, daily deals, and shop by category: fashion,
          electronics, grocery, fruits and vegetables.
        </p>
      </section>

      {/* Shop by category */}
      <section className="mb-12">
        <h2 className="section-title">
          Shop by Category
        </h2>
        <p className="section-text mb-5">
          Jump straight into what you need
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoryCards.map((cat) => (
            <NavLink
              key={cat.to}
              to={cat.to}
              className="surface group overflow-hidden transition-shadow duration-200 hover:shadow-lg"
            >
              <div className="home-img-frame aspect-square w-full rounded-none">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                    cat.cover ? "object-cover" : "object-contain p-2"
                  }`}
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {cat.desc}
                </p>
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* Product filters + grid */}
      <section>
        <h2 className="section-title mb-5">
          Products for You
        </h2>

        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveFilter(id)}
              aria-pressed={activeFilter === id}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === id
                  ? "mainColor text-white border border-transparent"
                  : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400"
              }`}
            >
              <Icon className="text-sm" />
              {label}
            </button>
          ))}
        </div>

        {status === "loading" && (
          <ProductGridSkeleton />
        )}

        {status !== "loading" && filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-12">
            No products to show right now. Please try again in a while.
          </p>
        )}

        <ProductGrid>
          {filteredProducts.map((item) => (
            <Producttemp key={item.productId} item={item} />
          ))}
        </ProductGrid>
      </section>
    </div>
  );
};

export default Explore;
