import { FaRegStar, FaStar } from "react-icons/fa6";

const Rating = ({ value = 0, className = "text-xs" }) => (
  <div className={`flex items-center gap-0.5 ${className}`}>
    {[1, 2, 3, 4, 5].map((n) =>
      n <= Math.round(value) ? (
        <FaStar key={n} className="text-amber-400" aria-hidden="true" />
      ) : (
        <FaRegStar key={n} className="text-gray-300 dark:text-gray-600" aria-hidden="true" />
      )
    )}
    <span className="ml-1 font-medium text-gray-600 dark:text-gray-300">
      <span className="sr-only">Rated </span>
      {Number(value).toFixed(1)}
    </span>
  </div>
);

export default Rating;
