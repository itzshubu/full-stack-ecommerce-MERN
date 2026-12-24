import { useState, useEffect } from "react";
import Darkbtn from "./darkbtn";
import Icons from "./uiverse/icons";
import { NavLink, useLocation } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import { BiCategoryAlt } from "react-icons/bi";
import { MdOutlineExplore, MdOutlineLocalGroceryStore } from "react-icons/md";
import { IoHomeOutline } from "react-icons/io5";
import SearchBar from "./SearchBar";

const navClass = ({ isActive }) =>
  isActive ? "nav-link nav-link-active" : "nav-link";

const dropdownClass = ({ isActive }) =>
  isActive ? "nav-dropdown-link nav-dropdown-link-active" : "nav-dropdown-link";

const NavDropdown = ({
  id,
  label,
  icon: Icon,
  isActive,
  openMenu,
  setOpenMenu,
  menuClassName = "left-0",
  children,
}) => {
  const isOpen = openMenu === id;

  return (
    <li className="relative shrink-0" data-nav-dropdown>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpenMenu(isOpen ? null : id);
        }}
        className={`nav-link cursor-pointer w-full ${
          isActive ? "nav-link-active" : ""
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {Icon && <Icon />}
        {label}{" "}
        <FaCaretDown
          className={`text-xs inline transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <ul
        className={`absolute ${menuClassName} top-full pt-2 z-[250] min-w-[190px] transition-all duration-200 ${
          isOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <li
          className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-1.5"
          onClick={() => setOpenMenu(null)}
        >
          {children}
        </li>
      </ul>
    </li>
  );
};

const Navbar = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const isCategoriesActive = location.pathname.startsWith("/categories");
  const isGroceryActive =
    location.pathname.startsWith("/grocery") ||
    location.pathname === "/fruits" ||
    location.pathname === "/vegetables";

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("[data-nav-dropdown]")) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!openMenu) return;

    const closeOnScroll = () => setOpenMenu(null);

    window.addEventListener("scroll", closeOnScroll, true);
    window.addEventListener("wheel", closeOnScroll, { passive: true, capture: true });

    return () => {
      window.removeEventListener("scroll", closeOnScroll, true);
      window.removeEventListener("wheel", closeOnScroll, true);
    };
  }, [openMenu]);

  return (
    <header className="sticky top-0 z-[200] overflow-visible isolate">
      <div className="mainColor text-white">
        <div className="page flex items-center justify-between gap-3 py-2.5">
          <NavLink to="/" className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl">
            <img className="h-9 w-9 rounded-full bg-white p-1" src="/vite.svg" alt="" />
            ShopFlick
          </NavLink>
          <div className="mx-4 hidden max-w-xl flex-1 md:block">
            <SearchBar />
          </div>
          <div className="flex shrink-0 items-center gap-1 md:gap-2">
            <Darkbtn />
            <div className="hidden sm:block">
              <Icons />
            </div>
          </div>
        </div>
        <div className="page pb-2.5 md:hidden">
          <SearchBar variant="compact" />
        </div>
      </div>

      <nav aria-label="Main" className="relative overflow-visible border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <ul className="flex items-center justify-between px-3 text-sm font-medium sm:justify-center sm:gap-6 md:gap-8 md:py-2 md:text-base">
          <li className="shrink-0">
            <NavLink to="/" end className={navClass} onClick={() => setOpenMenu(null)}>
              <IoHomeOutline /> Home
            </NavLink>
          </li>
          <li className="shrink-0">
            <NavLink to="/explore" className={navClass} onClick={() => setOpenMenu(null)}>
              <MdOutlineExplore /> Explore
            </NavLink>
          </li>

          <NavDropdown
            id="categories"
            label="Categories"
            icon={BiCategoryAlt}
            isActive={isCategoriesActive}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          >
            <NavLink to="/categories/all" className={dropdownClass}>All</NavLink>
            <NavLink to="/categories/menscloths" className={dropdownClass}>Men&apos;s Wear</NavLink>
            <NavLink to="/categories/womenscloths" className={dropdownClass}>Women&apos;s Wear</NavLink>
            <NavLink to="/categories/electronics" className={dropdownClass}>Electronics</NavLink>
            <NavLink to="/categories/jewelery" className={dropdownClass}>Jewellery</NavLink>
          </NavDropdown>

          <NavDropdown
            id="grocery"
            label="Grocery"
            icon={MdOutlineLocalGroceryStore}
            menuClassName="right-0 sm:right-auto sm:left-0"
            isActive={isGroceryActive}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          >
            <NavLink to="/grocery/all" className={dropdownClass}>All Grocery</NavLink>
            <NavLink to="/grocery/wheat" className={dropdownClass}>Wheat & Grains</NavLink>
            <NavLink to="/grocery/rice" className={dropdownClass}>Rice</NavLink>
            <NavLink to="/grocery/oil" className={dropdownClass}>Cooking Oil</NavLink>
            <NavLink to="/fruits" className={dropdownClass}>Fruits</NavLink>
            <NavLink to="/vegetables" className={dropdownClass}>Vegetables</NavLink>
          </NavDropdown>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
