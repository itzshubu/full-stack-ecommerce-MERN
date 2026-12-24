import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebook, FaLinkedin, FaLocationArrow, FaMobileAlt } from "react-icons/fa";

const footerStyle = {
  backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.92)), url("/footerimg.png")`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
};

const columns = [
  {
    title: "Shop",
    links: [
      { to: "/", label: "Home" },
      { to: "/explore", label: "Explore" },
      { to: "/categories/all", label: "All Products" },
      { to: "/cart", label: "Cart" },
      { to: "/wishlist", label: "Wishlist" },
      { to: "/orders", label: "My Orders" },
    ],
  },
  {
    title: "Categories",
    links: [
      { to: "/categories/menscloths", label: "Men's Wear" },
      { to: "/categories/womenscloths", label: "Women's Wear" },
      { to: "/categories/electronics", label: "Electronics" },
      { to: "/categories/jewelery", label: "Jewellery" },
      { to: "/grocery/all", label: "Grocery" },
      { to: "/fruits", label: "Fruits" },
      { to: "/vegetables", label: "Vegetables" },
    ],
  },
];

const socials = [
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebook },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedin },
];

const Footer = () => (
  // Extra bottom padding on phones keeps content clear of the fixed tab bar
  <footer className="bg-slate-900 pb-[60px] text-white sm:pb-0" style={footerStyle}>
    <div className="page grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-4 md:py-14">
      <div className="col-span-2 md:col-span-1">
        <p className="flex items-center gap-2 text-2xl font-bold">
          <img src="/vite.svg" alt="" className="h-9 w-9 rounded-full bg-white p-1" />
          ShopFlick
        </p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-300">
          Your one-stop shop for fashion, electronics, jewellery and groceries.
        </p>
      </div>

      {columns.map(({ title, links }) => (
        <div key={title}>
          <h2 className="mb-3 font-semibold">{title}</h2>
          <ul className="space-y-2.5 text-sm text-gray-300">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="col-span-2 md:col-span-1">
        <h2 className="mb-3 font-semibold">Contact</h2>
        <div className="space-y-2.5 text-sm text-gray-300">
          <p className="flex items-center gap-3">
            <FaLocationArrow aria-hidden="true" /> Una, Himachal Pradesh
          </p>
          <a href="tel:+918219644580" className="flex w-fit items-center gap-3 hover:text-white">
            <FaMobileAlt aria-hidden="true" /> +91 8219644580
          </a>
        </div>
        <div className="mt-5 flex gap-4 text-2xl text-gray-300">
          {socials.map(({ href, label, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="transition-colors hover:text-white">
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
