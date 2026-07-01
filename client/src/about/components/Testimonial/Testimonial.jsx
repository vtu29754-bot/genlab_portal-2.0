import styles from "./Testimonial.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaStar } from "react-icons/fa";

import "swiper/css";

function Testimonial() {

  const testimonials = [
    {
      name: "John D.",
      role: "Specialist Eye care",
      img: "/images/images_files/author-1.jpg",
    },
    {
      name: "Eleanor Hayes",
      role: "Research Scientist, Biotech",
      img: "/images/images_files/author-2.jpg",
    },
    {
      name: "Daniel Brooks",
      role: "Product Manager, Pharma",
      img: "/images/images_files/author-3.jpg",
    },
    {
      name: "Olivia Carter",
      role: "R&D Lead, Chemical Industry",
      img: "/images/images_files/author-4.jpg",
    },
  ];

  return (
    <section className={styles.testimonial}>

      {/* ✅ TOP HEADER */}
      <div className={styles.top}>
        <span className={styles.tag}>Our Testimonials</span>

        <h2>
          Voices from our <span>customers</span>
        </h2>

        <p>
          Hear genuine insights from clients who rely on our laboratory services
          for accurate testing, data-driven solutions, and research support.
        </p>
      </div>

      {/* ✅ SLIDER */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
      >

        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>

            <div className={styles.card}>

              {/* ✅ STARS */}
              <div className={styles.stars}>
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>

              {/* ✅ TEXT */}
              <p className={styles.text}>
                “The level of scientific support and data reporting expectations.
                Their services helped validate our product for regulatory approval.”
              </p>

              {/* ✅ DIVIDER */}
              <div className={styles.line}></div>

              {/* ✅ USER */}
              <div className={styles.user}>

                <div className={styles.avatar}>
                  <img src={item.img} alt={item.name} />
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>

              </div>

            </div>

          </SwiperSlide>
        ))}

      </Swiper>

      {/* ✅ BOTTOM */}
      <div className={styles.bottomSection}>

        {/* LEFT */}
        <div className={styles.left}>


          <div className={styles.phoneIcon}>📞</div>

          <p>
            Connect with us today and take the first step toward clearer vision –
            <span> View All Testimonials</span>
          </p>

        </div>

        {/* RIGHT */}
        <div className={styles.rightRating}>

          <div className={styles.dot}></div>

          <span className={styles.score}>4.9</span>

          <div className={styles.starsInline}>
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>

          <span className={styles.review}>
            Over 4200 Reviews
          </span>

        </div>

      </div>

    </section>
  );
}

export default Testimonial;