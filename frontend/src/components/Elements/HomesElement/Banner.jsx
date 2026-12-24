import { Link } from "react-router-dom";
import { FaShippingFast } from "react-icons/fa";
import { MdOutlineLocalOffer, MdOutlinePayment, MdOutlineVerified } from "react-icons/md";
import { amazon } from "../../../config/images.js";

const perks = [
  { icon: MdOutlineVerified, label: "Quality products" },
  { icon: FaShippingFast, label: "Fast delivery" },
  { icon: MdOutlinePayment, label: "Easy payment" },
  { icon: MdOutlineLocalOffer, label: "Regular offers" },
];

const Banner = () => (
  <section className="page pt-10 sm:pt-14">
    <div className="surface grid items-center gap-6 overflow-hidden p-4 sm:grid-cols-[2fr_3fr] sm:gap-10 sm:p-8">
      <div className="home-img-frame aspect-[4/3] w-full sm:aspect-[4/5] sm:max-h-[420px]">
        <img
          src={amazon.womensMaxi}
          alt="Woman wearing a cream maxi dress"
          className="h-full w-full object-contain p-2"
        />
      </div>
      <div className="pb-2 sm:pb-0">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Winter sale: up to 50% off
        </h2>
        <p className="mt-3 max-w-lg leading-relaxed text-gray-600 dark:text-gray-400">
          Refresh your wardrobe for the season with dresses, layers and everyday
          essentials at reduced prices.
        </p>
        <ul className="mt-6 grid gap-3 min-[400px]:grid-cols-2">
          {perks.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm font-medium sm:text-base">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <Icon aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <Link to="/categories/womenscloths" className="btn1 mt-7 inline-block">
          Shop the sale
        </Link>
      </div>
    </div>
  </section>
);

export default Banner;
