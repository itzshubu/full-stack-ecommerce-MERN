import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { getSearchPath, decodeSearchQuery } from "../utils/search";

const SearchBar = ({ variant = "default", className = "" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (location.pathname.startsWith("/search/")) {
      const segment = location.pathname.slice("/search/".length);
      setQuery(decodeSearchQuery(segment));
    }
  }, [location.pathname]);

  const handleSearch = () => {
    const path = getSearchPath(query);
    if (path) navigate(path);
  };

  const isCompact = variant === "compact";

  return (
    <div
      className={`flex items-center gap-2 rounded-full border border-transparent bg-white dark:bg-gray-800 dark:border-gray-700 focus-within:ring-2 focus-within:ring-white/70 ${
        isCompact ? "px-3 py-1.5" : "px-4 py-2"
      } ${className}`}
    >
      <button
        type="button"
        onClick={handleSearch}
        className="shrink-0 text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity"
        aria-label="Search"
      >
        <FaSearch className={isCompact ? "text-base" : "text-lg"} />
      </button>
      <input
        type="search"
        placeholder="Search products..."
        aria-label="Search products"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        className={`outline-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent border-none w-full min-w-0 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 ${
          isCompact ? "text-sm" : "text-base"
        }`}
      />
    </div>
  );
};

export default SearchBar;
