import styles from "./WhyChooseUs.module.css";
import { FaFlask, FaStar, FaPhoneAlt } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className={styles.why}>

      <div className={styles.container}>

        {/* TOP */}
        <div className={styles.top}>
          <span className={styles.tag}>Why Choose Us</span>

          <h2>
            Why our scientific <span>expertise</span>
          </h2>

          <p>
            Our team combines domain knowledge, validated methodologies,
            and specialized laboratory techniques.
          </p>
        </div>

        {/* GRID */}
        <div className={styles.grid}>

          {/* IMAGE 1 */}
          <div className={styles.smallImg}>
            <img
  src="/images/chooseus1.png"
  alt="lab"
/>
          </div>

          {/* BIG IMAGE */}
          <div className={styles.bigImg}>
          <img
  src="/images/chooseus2.png"
  alt="lab"></img>
          </div>

          {/* CARD 99% */}
          <div className={styles.card}>
            <FaFlask className={styles.icon} />

            <h2>99.9%</h2>

            <p>
              High-end analytical instruments deliver near-perfect precision
            </p>
          </div>

          {/* LEFT PROGRESS CARD */}
          <div className={styles.progressCard}>
            <div className={styles.circle}>75%</div>

            <p>High-Accuracy Test Results</p>
          </div>

          {/* MIDDLE PROGRESS BAR */}
          <div className={styles.progressBarBox}>
            <div className={styles.label}>
              <span>Safety Compliance</span>
              <span>90%</span>
            </div>

            <div className={styles.bar}>
              <div className={styles.fill}></div>
            </div>
          </div>

          {/* IMAGE 2 */}
          <div className={styles.smallImg}>
                      <img
  src="/images/approach1.png"
  alt="lab"></img>
          </div>

        </div>

        {/* CTA (same style reused) */}
        <div className={styles.cta}>

          <div className={styles.ctaLeft}>
            <div className={styles.avatar}></div>

            <div className={styles.phoneIcon}>
              <FaPhoneAlt />
            </div>

            <p>
              Connect with us today and take the first step toward clearer vision –
              <span> Contact Us</span>
            </p>
          </div>

          <div className={styles.rating}>
            <span className={styles.score}>4.9</span>

            <div className={styles.stars}>
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>

            <span className={styles.review}>Over 4200 Reviews</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;