import { Link } from "react-router-dom";
import Slider from "react-slick";
import { amazon } from "../../../config/images.js";

const slides = [
  {
    id: 1,
    img: amazon.womensDress,
    title: "Up to 50% off on all Women's Wear",
    description:
      "Upgrade your wardrobe with our exclusive sale. Shop trendy dresses, chic tops, and more, for a limited time only.",
    route: "/categories/womenscloths",
    cta: "Shop Women's Wear",
  },
  {
    id: 2,
    img: amazon.backpack,
    title: "Up to 30% off on all Men's Wear",
    description:
      "Revamp your style with our exclusive sale. Shop dapper shirts, cool jackets, and more, for a limited time only.",
    route: "/categories/menscloths",
    cta: "Shop Men's Wear",
  },
  {
    id: 3,
    img: amazon.headphones,
    title: "Up to 70% off on all Electronics",
    description:
      "Upgrade your tech with our massive sale. Shop the latest gadgets and accessories, for a limited time only.",
    route: "/categories/electronics",
    cta: "Shop Electronics",
  },
];

const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  cssEase: "ease-in-out",
  pauseOnHover: true,
  pauseOnFocus: true,
};

const Hero = () => (
  <section className="relative overflow-hidden bg-blue-50 dark:bg-gray-900">
    <div className="mainColor pointer-events-none absolute -right-24 -top-40 h-[280px] w-[280px] rotate-45 rounded-3xl lg:-right-20 lg:-top-48 lg:h-[520px] lg:w-[520px]" />
    <div className="page slider relative pb-6 pt-6 sm:py-12">
      <Slider {...settings}>
        {slides.map((item) => (
          <div key={item.id}>
            <div className="grid items-center gap-6 sm:grid-cols-2 sm:gap-10">
              <div className="order-2 text-center sm:order-1 sm:text-left">
                <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-6xl lg:leading-[1.1]">
                  {item.title}
                </h1>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-gray-700 dark:text-gray-300 sm:mx-0 sm:mt-5 sm:text-base">
                  {item.description}
                </p>
                <Link to={item.route} className="btn1 mt-5 inline-block sm:mt-7">
                  {item.cta}
                </Link>
              </div>
              <div className="order-1 flex justify-center sm:order-2">
                <div className="home-img-frame aspect-square w-full max-w-[230px] rounded-2xl p-4 sm:max-w-[420px] sm:p-6">
                  <img src={item.img} alt="" className="h-full w-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  </section>
);

export default Hero;
