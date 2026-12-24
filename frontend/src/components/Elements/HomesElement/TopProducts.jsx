import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductImage from "../../ui/ProductImage";
import Rating from "../../ui/Rating";
import { amazon } from "../../../config/images.js";

// Shown until the live product with the same id is available
const fallbackProducts = [
  {
    id: 34,
    img: amazon.mensShirt,
    title: "Casual Wear",
    description:
      "Premium men's casual shirt crafted for comfort and style—perfect for any occasion.",
  },
  {
    id: 35,
    img: amazon.mensPolo,
    title: "Printed Shirt",
    description:
      "Premium printed shirt with superior fabric and eye-catching designs.",
  },
  {
    id: 36,
    img: amazon.womensBlouse,
    title: "Women's Blouse",
    description:
      "High-quality women's blouse made for comfort and lasting style.",
  },
];

const TopProducts = () => {
  const { products } = useSelector((data) => data.MyProducts);

  // Prefer live data so the card always matches the product page it opens
  const items = fallbackProducts.map((fallback) => {
    const live = products.find((p) => p.productId === fallback.id);
    return live
      ? {
          id: live.productId,
          img: live.image,
          title: live.name,
          description: live.description,
          rating: live.rating,
        }
      : fallback;
  });

  return (
    <section className="border-y border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="page py-10 sm:py-14">
        <h2 className="section-title">Best products</h2>
        <p className="section-text mb-6">
          Customer-favourite styles that combine quality and elegance.
        </p>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group flex gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-3 transition-shadow duration-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-950 md:flex-col md:p-4"
            >
              <div className="home-img-frame aspect-square w-28 shrink-0 self-start md:w-full">
                <ProductImage
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105 md:p-4"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="line-clamp-2 font-semibold md:text-lg">{item.title}</h3>
                {item.rating != null && <Rating value={item.rating} className="mt-1 text-sm" />}
                <p className="mt-1.5 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
                <span className="mt-auto pt-3 text-sm font-semibold text-blue-600 group-hover:underline dark:text-blue-400">
                  View product
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProducts;

