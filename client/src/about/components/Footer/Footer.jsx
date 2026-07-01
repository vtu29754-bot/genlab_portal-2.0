import styles from "./Footer.module.css";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className={styles.footer}>

      {/* ✅ MAIN CONTENT */}
      <div className={styles.container}>

        {/* ✅ LEFT */}
        <div className={styles.col}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🧪</span>
            Genlab.
          </div>

          <p>
            We are a trusted laboratory and scientific research
            service provider committed to accuracy, reliability,
            and innovation.
          </p>

          <div className={styles.socials}>
            <span><FaPinterestP /></span>
            <span><FaXTwitter /></span>
            <span><FaFacebookF /></span>
            <span><FaInstagram /></span>
          </div>
        </div>

        {/* ✅ QUICK LINKS */}
        <div className={styles.col}>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Our Services</li>
            <li>Our Blogs</li>
          </ul>
        </div>

        {/* ✅ HOURS */}
        <div className={styles.col}>
          <h4>Working Hours</h4>
          <p>Mon - Fri: 09AM - 06PM</p>
          <p>Saturday: 10AM - 02PM</p>
          <p>Sunday: Closed</p>
        </div>

        {/* ✅ MAP */}
        <div className={styles.col}>
          <h4>Our Branches</h4>
          <div className={styles.map}>
            <img
              src="/images/images_files/footer-branch-image.png"
              alt="map"
            />
          </div>
        </div>

      </div>

      {/* ✅ CONTACT ROW */}
      <div className={styles.contactRow}>
        <div><FaPhoneAlt /> +123 456 789</div>
        <div><FaEnvelope /> info@domainname.com</div>
        <div><FaMapMarkerAlt /> 456 Science Park Road, City</div>
      </div>

      {/* ✅ COPYRIGHT */}
      <div className={styles.copy}>
        Copyright © 2026 Genlab. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;