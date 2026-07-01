import styles from "./Navbar.module.css";
import { FaSearch, FaArrowRight, FaFlask } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className={styles.navbar}>

      <div className={styles.container}>

        {/* ✅ LOGO WITH ICON */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <FaFlask />
          </div>
          <span>Genlab.</span>
        </div>

        {/* ✅ LINKS */}
        <nav className={styles.navLinks}>
          <Link to="/">Home</Link>

          <Link to="/about" className={styles.active}>
            About Us
          </Link>

          <a href="#">Services</a>
          <a href="#">Blog</a>
          <a href="#">Pages</a>
          <a href="#">Contact Us</a>

          <Link to="/donate">Donate</Link>
        </nav>

        {/* ✅ RIGHT */}
        <div className={styles.right}>
          <button className={styles.search}>
            <FaSearch />
          </button>

          <Link to="/donate" className={styles.btn}>
            Donate Now <FaArrowRight />
          </Link>
        </div>

      </div>

    </header>
  );
}

export default Navbar;