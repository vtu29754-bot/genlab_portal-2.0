import styles from "./OurApproach.module.css";
import { FaCheckCircle } from "react-icons/fa";

function OurApproach() {
  return (
    <section className={styles.approach}>

      <div className={styles.container}>

        {/* ROW 1 */}
        <div className={styles.row}>

          {/* LEFT TEXT */}
          <div className={styles.textBox}>
            <span className={styles.tag}>Our Approach</span>

            <h2>
              Precision-driven approach <br />
              <span>to scientific research</span>
            </h2>

            <hr />

            <h3>Objective-Driven Research Planning</h3>

            <p>
              Every project begins with a thorough understanding of research goals,
              scope, and regulatory requirements.
            </p>

            <div className={styles.points}>
              <p><FaCheckCircle /> Client-aligned study goals</p>
              <p><FaCheckCircle /> Strategic research roadmapping</p>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className={styles.imageBox}>
            <img src="/images/approach2.png" alt="lab" />
          </div>

        </div>

        {/* ROW 2 */}
        <div className={styles.row}>

          {/* LEFT IMAGE */}
          <div className={styles.imageBox}>

<img
  src="/images/approach1.png"
  alt="lab"
/>


          </div>

          {/* RIGHT TEXT */}
          <div className={styles.textBox}>

            <h3>Methodical Experimental Design</h3>

            <p>
              Every project begins with a thorough understanding of research goals,
              scope, and regulatory requirements.
            </p>

            <div className={styles.points}>
              <p><FaCheckCircle /> Data-focused design strategy</p>
              <p><FaCheckCircle /> Objective-driven study planning</p>
            </div>

            <hr />

            <h3>Advanced Laboratory Execution</h3>

            <p>
              Every project begins with a thorough understanding
              of research workflow and scientific processes.
            </p>

            <div className={styles.points}>
              <p><FaCheckCircle /> Strict safety protocols</p>
              <p><FaCheckCircle /> Skilled lab professionals</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default OurApproach;