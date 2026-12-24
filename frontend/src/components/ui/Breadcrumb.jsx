import { Fragment } from "react";
import { Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { MdChevronRight } from "react-icons/md";

/** items: [{ label, to? }] - the last item is the current page */
const Breadcrumb = ({ items }) => (
  <nav
    aria-label="Breadcrumb"
    className="flex min-w-0 items-center gap-1.5 py-4 text-sm text-gray-500 dark:text-gray-400"
  >
    <Link to="/" aria-label="Home" className="shrink-0 transition-colors hover:text-blue-600 dark:hover:text-blue-400">
      <IoHomeOutline className="text-lg" />
    </Link>
    {items.map(({ label, to }) => (
      <Fragment key={label}>
        <MdChevronRight className="shrink-0 text-lg text-gray-400" aria-hidden="true" />
        {to ? (
          <Link to={to} className="shrink-0 transition-colors hover:text-blue-600 dark:hover:text-blue-400">
            {label}
          </Link>
        ) : (
          <span aria-current="page" className="truncate font-medium text-gray-900 dark:text-gray-100">
            {label}
          </span>
        )}
      </Fragment>
    ))}
  </nav>
);

export default Breadcrumb;
