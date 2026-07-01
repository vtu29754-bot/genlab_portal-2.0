import styles from "./Research.module.css";
import { FaArrowRight, FaHeadset } from "react-icons/fa";

function Research() {
  return (
    <section className={styles.research}>

      <div className={styles.container}>

        {/* ✅ LEFT SIDE */}
        <div className={styles.left}>

          <span className={styles.tag}>What We Do</span>

          <h2>
            Pioneering research for a <br />
            <span>smarter future</span>
          </h2>

          <p>
            We use science and research to create better, smarter solutions
            for the future—making life easier, industries stronger, and
            technology more efficient.
          </p>

          {/* ✅ PROGRESS */}
          <div className={styles.progressBox}>

            <div className={styles.progressLabel}>
              <span>Safety Compliance</span>
              <span>90%</span>
            </div>

            <div className={styles.bar}>
              <div className={styles.fill}></div>
            </div>

          </div>

          {/* ✅ STATS */}
          <div className={styles.stats}>

            <div className={styles.statCard}>
              <h3>80%</h3>
              <p>Global collaboration</p>
            </div>

            <div className={styles.statCard}>
              <FaHeadset />
              <h3>24/7</h3>
              <p>Emergency Support</p>
            </div>

          </div>

          {/* ✅ BUTTON + CONTACT */}
          <div className={styles.bottom}>

            <button className={styles.btn}>
              Book Appointment <FaArrowRight />
            </button>

            <div className={styles.contact}>
              <span>Call Us!</span>
              <h4>+123 456 789</h4>
            </div>

          </div>

        </div>

        {/* ✅ RIGHT SIDE */}
        <div className={styles.right}>

          {/* ✅ ARC */}
          <div className={styles.arc}></div>

          {/* ✅ IMAGE */}
          <div className={styles.image}>
            <img src="/images/images_files/what-we-do-image.png" alt="what we do" />
          </div>

          {/* ✅ PROFILE CARD */}
          <div className={styles.profileCard}>

            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="profile"
              className={styles.avatar}
            />

            <div>
              <h4>Robert Fox</h4>
              <span>CEO & Founders</span>
            </div>

          </div>

        </div>

      </div> {/* ✅ IMPORTANT FIX: container closing */}

    </section>
  );
}

export default Research;