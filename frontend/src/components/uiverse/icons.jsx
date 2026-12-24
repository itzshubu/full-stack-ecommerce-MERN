import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaRegHeart } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { IoHomeOutline } from "react-icons/io5";
import {
  MdOutlineExplore,
  MdOutlinePersonOutline,
  MdOutlineShoppingCart,
} from "react-icons/md";
import LogoutConfirmModal from "../LogoutConfirmModal";
import { useLogoutConfirm } from "../../hooks/useLogoutConfirm";

const useCartCount = () =>
  useSelector((data) =>
    data.MyCart.cartProducts.reduce((sum, item) => sum + (item.quentity || 1), 0)
  );

const CartIcon = () => {
  const count = useCartCount();
  return (
    <span className="relative flex">
      <MdOutlineShoppingCart />
      {count > 0 && (
        <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold leading-none text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </span>
  );
};

const iconNavClass = ({ isActive }) =>
  isActive ? "icon-nav-link icon-nav-link-active" : "icon-nav-link";

/** Profile / cart / logout icons in the header (sm and up) */
const HeaderIcons = () => {
  const { showLogoutModal, isLoggingOut, openLogoutConfirm, closeLogoutConfirm, confirmLogout } =
    useLogoutConfirm();

  return (
    <div className="flex items-center gap-1 md:gap-2">
      <LogoutConfirmModal
        open={showLogoutModal}
        loading={isLoggingOut}
        onCancel={closeLogoutConfirm}
        onConfirm={confirmLogout}
      />
      <NavLink to="/profile" className={iconNavClass} title="Profile" aria-label="Profile">
        <MdOutlinePersonOutline />
      </NavLink>
      <NavLink to="/wishlist" className={iconNavClass} title="Wishlist" aria-label="Wishlist">
        <FaRegHeart className="text-[19px]" />
      </NavLink>
      <NavLink to="/cart" className={iconNavClass} title="Cart" aria-label="Cart">
        <CartIcon />
      </NavLink>
      <button
        type="button"
        className="icon-nav-link"
        onClick={openLogoutConfirm}
        title="Logout"
        aria-label="Logout"
      >
        <IoMdLogOut />
      </button>
    </div>
  );
};

const tabClass = ({ isActive }) => (isActive ? "tab-link tab-link-active" : "tab-link");

/** Fixed bottom navigation on phones */
export const MobileTabBar = () => {
  const { showLogoutModal, isLoggingOut, openLogoutConfirm, closeLogoutConfirm, confirmLogout } =
    useLogoutConfirm();

  return (
    <>
      <LogoutConfirmModal
        open={showLogoutModal}
        loading={isLoggingOut}
        onCancel={closeLogoutConfirm}
        onConfirm={confirmLogout}
      />
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-[100] flex h-[60px] border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 sm:hidden"
      >
        <NavLink to="/" end className={tabClass}>
          <span className="text-[22px]"><IoHomeOutline /></span>
          Home
        </NavLink>
        <NavLink to="/explore" className={tabClass}>
          <span className="text-[22px]"><MdOutlineExplore /></span>
          Explore
        </NavLink>
        <NavLink to="/cart" className={tabClass}>
          <span className="text-[22px]"><CartIcon /></span>
          Cart
        </NavLink>
        <NavLink to="/profile" className={tabClass}>
          <span className="text-[22px]"><MdOutlinePersonOutline /></span>
          Profile
        </NavLink>
        <button type="button" className="tab-link" onClick={openLogoutConfirm}>
          <span className="text-[22px]"><IoMdLogOut /></span>
          Logout
        </button>
      </nav>
    </>
  );
};

export default HeaderIcons;
