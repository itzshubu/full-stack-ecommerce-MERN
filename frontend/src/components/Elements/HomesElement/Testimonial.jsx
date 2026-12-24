import Slider from "react-slick"

const testimonials = [
        {
          id: 1,
          name: "Victor",
          text: "Very good quality and excellent service, highly recommend!",
          img: "https://randomuser.me/api/portraits/men/1.jpg"
        },
        {
          id: 2,
          name: "Sophia",
          text: "I am extremely satisfied with my purchase. The customer support was outstanding.",
          img: "https://randomuser.me/api/portraits/women/2.jpg"
        },
        {
          id: 3,
          name: "James",
          text: "Top-notch quality! Everything exceeded my expectations.",
          img: "https://randomuser.me/api/portraits/men/3.jpg"
        },
        {
          id: 4,
          name: "Olivia",
          text: "Fantastic experience! The product was exactly as described, and delivery was fast.",
          img: "https://randomuser.me/api/portraits/women/4.jpg"
        },
        {
          id: 5,
          name: "Liam",
          text: "A wonderful shopping experience! The services were impeccable and the quality is superb.",
          img: "https://randomuser.me/api/portraits/men/5.jpg"
        },
        {
          id: 6,
          name: "Emma",
          text: "Quick delivery and high-quality items. Will definitely shop here again!",
          img: "https://randomuser.me/api/portraits/women/6.jpg"
        }
      ]
      


const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  pauseOnHover: true,
  pauseOnFocus: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 1 } },
  ],
};

const Testimonial = () => (
  <section className="page py-10 sm:py-14">
    <h2 className="section-title">What our customers say</h2>
    <p className="section-text mb-6">Feedback from people who shop with us.</p>

    <div className="slider slider-equal -mx-2">
      <Slider {...settings}>
        {testimonials.map((item) => (
          <div key={item.id} className="h-full px-2">
            <figure className="surface flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
              <blockquote className="leading-relaxed text-gray-700 dark:text-gray-300">
                &ldquo;{item.text}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <img src={item.img} alt="" className="h-11 w-11 rounded-full" />
                <span className="font-semibold">{item.name}</span>
              </figcaption>
            </figure>
          </div>
        ))}
      </Slider>
    </div>
  </section>
);

export default Testimonial