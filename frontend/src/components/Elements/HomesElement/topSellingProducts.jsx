import { FaStar } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { amazon } from "../../../config/images.js";

const ProductData = [
  {
    id: 2,
    img: "https://img.freepik.com/free-photo/smiling-young-handsome-guy-wearing-black-t-shirt-holding-bag-shoulder-isolated-orange-wall_141793-91491.jpg?ga=GA1.1.2066432878.1696925075&semt=ais_hybrid",
    cover: true,
    title: "Men's Uppers",
    rating: "4.5",
    color: "Orange",
    route: "/categories/menscloths",
  },
  {
    id: 3,
    img: amazon.goggles,
    title: "Goggles",
    rating: "4.7",
    color: "Black",
    route: "/categories/electronics",
  },
  {
    id: 1,
    img: amazon.womensDress,
    title: "Women's Dresses",
    rating: "5",
    color: "Floral",
    route: "/categories/womenscloths",
  },
  {
    id: 4,
    img: "https://img.freepik.com/premium-photo/guy-holds-shows-empty-eco-bag-yellow-background-smiles-no-plastic_164411-2043.jpg?ga=GA1.1.2066432878.1696925075&semt=ais_hybrid",
    cover: true,
    title: "Men's Bottom Wear",
    rating: "4.4",
    color: "Yellow",
    route: "/categories/menscloths",
  },
  {
    id: 5,
    img: amazon.womensSkirt,
    title: "Women's Western",
    rating: "4.5",
    color: "Casual",
    route: "/categories/womenscloths",
  },
];

const TopSellingProducts = () => (
  <section className="page py-10 sm:py-14">
    <h2 className="section-title">Top selling</h2>
    <p className="section-text mb-6">Our most popular picks, loved by customers.</p>

    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {ProductData.map((item) => (
        <Link
          key={item.id}
          to={item.route}
          className="surface group overflow-hidden transition-shadow duration-200 hover:shadow-lg"
        >
          <div className="home-img-frame aspect-[4/5] w-full rounded-none">
            <img
              src={item.img}
              alt={item.title}
              className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                item.cover ? "object-cover" : "object-contain p-3"
              }`}
            />
          </div>
          <div className="p-3">
            <h3 className="line-clamp-1 text-sm font-semibold sm:text-base">{item.title}</h3>
            <div className="mt-1 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{item.color}</span>
              <span className="flex items-center gap-1">
                <FaStar className="text-amber-400" aria-hidden="true" />
                {item.rating}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default TopSellingProducts;
