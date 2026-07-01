import styles from "./Hero.module.css";

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>About us</h1>
        <p>Home / About Us</p>
      </div>

    </section>
  );
}

export default Hero;