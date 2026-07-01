import styles from "./AboutSection.module.css";
import { FaPlay, FaArrowRight, FaFlask, FaGem } from "react-icons/fa";

function AboutSection() {
  return (
    <section className={styles.about}>

      <div className={styles.container}>

        {/* ✅ LEFT SIDE */}
        <div className={styles.left}>

          {/* ✅ MAIN IMAGE */}
          <div className={styles.mainImg}>
            <img
              src="/images/images_files/about-us-image.jpg"
              alt="lab"
            />
          </div>

          {/* ✅ OVERLAY CARD (IMAGE + PLAY ICON) */}
          <div className={styles.videoCard}>
            <img
              src="https://images.unsplash.com/photo-1582719471384-894fbb16e074"
              alt="video"
            />

            <div className={styles.playBtn}>
              <FaPlay />
            </div>

            <span className={styles.verticalText}>
              24/7 Emergency Support
            </span>
          </div>

        </div>

        {/* ✅ RIGHT SIDE */}
        <div className={styles.right}>

          <span className={styles.tag}>About Our Laboratory</span>

          <h2>
            Bridging theory & <br />
            <span>scientific research</span>
          </h2>

          <p>
            We take scientific theories and turn them into real-world
            solutions through accurate testing and analysis.
          </p>

          {/* ✅ CARDS */}
          <div className={styles.cards}>

            <div className={styles.card}>
              <div className={styles.icon}>
                <FaFlask />
              </div>
              <h4>Our Mission</h4>
              <p>Deliver high accuracy experimentation.</p>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>
                <FaGem />
              </div>
              <h4>Our Vision</h4>
              <p>Become a leader in lab innovation.</p>
            </div>

          </div>

          {/* ✅ BOTTOM */}
          <div className={styles.bottom}>

            <button className={styles.btn}>
              Contact Us <FaArrowRight />
            </button>

            <div className={styles.author}>
              <img
                src="/images/images_files/author-1.jpg"
                alt="author"
              />
              <div>
                <h5>Savannah Nguyen</h5>
                <span>Medical Assistant</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;