import styles from "./Team.module.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaShareAlt } from "react-icons/fa";

function Team() {
  return (
    <section className={styles.team}>

      <div className={styles.container}>

        {/* ✅ TOP */}
        <div className={styles.top}>
          <span className={styles.tag}>Our Team</span>

          <h2>
            Meet our dedicated team of <br />
            <span>scientific experts</span>
          </h2>
        </div>

        {/* ✅ CARDS */}
        <div className={styles.cards}>

          {/* ✅ CARD 1 */}
          <div className={styles.card}>
            <div className={styles.image}>
              <img src="/images/images_files/team-1.jpg" alt="team" />
            </div>

            <div className={styles.info}>
              <h3>Dr. Michael Anderson</h3>
              <p>Chief Scientific Officer</p>
            </div>

            <div className={styles.share}>
              <FaShareAlt />
            </div>

            <div className={styles.socials}>
              <span><FaFacebookF /></span>
              <span><FaInstagram /></span>
              <span><FaTwitter /></span>
            </div>
          </div>

          {/* ✅ CARD 2 */}
          <div className={styles.card}>
            <div className={styles.image}>
              <img src="/images/images_files/team-2.jpg" alt="team" />
            </div>

            <div className={styles.info}>
              <h3>Dr. Jonathan Miller</h3>
              <p>Senior Research Scientist</p>
            </div>

            <div className={styles.share}>
              <FaShareAlt />
            </div>

            <div className={styles.socials}>
              <span><FaFacebookF /></span>
              <span><FaInstagram /></span>
              <span><FaTwitter /></span>
            </div>
          </div>

          {/* ✅ CARD 3 */}
          <div className={styles.card}>
            <div className={styles.image}>
              <img src="/images/images_files/team-3.jpg" alt="team" />
            </div>

            <div className={styles.info}>
              <h3>Dr. Emily Carter</h3>
              <p>Laboratory Operations Manager</p>
            </div>

            <div className={styles.share}>
              <FaShareAlt />
            </div>

            <div className={styles.socials}>
              <span><FaFacebookF /></span>
              <span><FaInstagram /></span>
              <span><FaTwitter /></span>
            </div>
          </div>

        </div>

        {/* ✅ ✅ FIXED: BOTTOM INSIDE CONTAINER */}
        <div className={styles.bottom}>

          <div className={styles.iconCircle}>
            📞
          </div>

          <p>
            <b>Working Hours:</b> Monday–Saturday, 9:00 AM – 7:00 PM
          </p>

        </div>

      </div>

    </section>
  );
}

export default Team;
