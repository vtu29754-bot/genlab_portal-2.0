import styles from "./Solutions.module.css";
import { FaFlask, FaVial, FaDna } from "react-icons/fa";

function Solutions() {
  return (
    <section className={styles.solutions}>

      <div className={styles.container}>

        {/* CARDS */}
        <div className={styles.cards}>

          <div className={styles.card}>
            <div className={styles.icon}><FaFlask /></div>

            <h3>Technology-driven laboratory solutions</h3>

            <div className={styles.line}></div>

            <p>
              We deliver laboratory solutions powered by advanced technologies.
            </p>

            <h2>80%</h2>
            <span>Global collaboration</span>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}><FaVial /></div>

            <h3>Innovative Laboratory Research & Develop</h3>

            <div className={styles.line}></div>

            <p>
              We deliver laboratory solutions powered by advanced technologies.
            </p>

            <h2>50+</h2>
            <span>Advanced Laboratory Instruments</span>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}><FaDna /></div>

            <h3>Regulatory-Compliant Laboratory Testing</h3>

            <div className={styles.line}></div>

            <p>
              We deliver laboratory solutions powered by advanced technologies.
            </p>

            <h2>300+</h2>
            <span>Trusted Research Partners</span>
          </div>

        </div>

        {/* ✅ BOTTOM CTA */}
        <div className={styles.bottomSection}>

          {/* LEFT */}
          <div className={styles.left}>
            <div className={styles.avatar}></div>
            <div className={styles.phoneIcon}>📞</div>

            <p>
              Connect with us today and take the first step toward clearer vision –
              <span> Contact Us</span>
            </p>
          </div>

          {/* RIGHT */}
          <div className={styles.rating}>
            <span className={styles.score}>4.9</span>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.review}>Over 4200 Reviews</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Solutions;