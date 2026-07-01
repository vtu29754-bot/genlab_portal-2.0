import styles from "./Technology.module.css";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";

function Technology() {
  return (
    <section className={styles.tech}>

      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.left}>

          <div className={styles.image}>
          <img src="images/images_files/technology-image.jpg" alt="technology" />
          </div>

          {/* Overlay Card */}
          <div className={styles.overlayCard}>

            <h4>Working Hours</h4>

            <p>Mon - Fri: 09AM - 06PM</p>
            <p>Saturday: 10AM - 02PM</p>
            <p>Sunday: Closed</p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className={styles.right}>

          <span className={styles.tag}>Technology</span>

          <h2>
            Advanced technology and <br />
            <span>research infrastructure</span>
          </h2>

          <p>
            Our laboratories use modern technology and infrastructure
            to ensure accurate and reliable research results.
          </p>

          {/* ✅ FIXED CIRCLES */}
          <div className={styles.circles}>

            <div className={styles.circleItem}>
              <div className={styles.circle}>
                <span>82%</span>
              </div>
              <p>Data Platforms</p>
            </div>

            <div className={styles.circleItem}>
              <div className={styles.circle}>
                <span>92%</span>
              </div>
              <p>Research Tools</p>
            </div>

            <div className={styles.circleItem}>
              <div className={styles.circle}>
                <span>92%</span>
              </div>
              <p>Lab Automation</p>
            </div>

          </div>

          {/* CTA */}
          <div className={styles.bottom}>

            <button className={styles.btn}>
              Book Appointment <FaArrowRight />
            </button>

            <div className={styles.contact}>
              <FaPhoneAlt />
              <div>
                <span>Call Us Today!</span>
                <h4>+123 456 789</h4>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Technology;
