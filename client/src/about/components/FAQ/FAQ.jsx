import React, { useState } from "react";
import styles from "./FAQ.module.css";

function FAQ() {

  // ✅ all closed initially
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "What types of laboratory services do you offer?",
      answer:
        "All results are obtained using validated methods, advanced instruments, and standardized protocols to ensure accuracy and reproducibility.",
    },
    {
      question: "How accurate are your test results?",
      answer:
        "We maintain high accuracy with modern equipment and strict quality standards.",
    },
    {
      question: "What industries do you support?",
      answer:
        "We support biotech, pharma, chemical, and research industries.",
    },
    {
      question: "Do you support custom research projects?",
      answer:
        "Yes, we provide tailored research solutions based on client needs.",
    },
  ];

  return (
    <section className={styles.faq}>

      <div className={styles.container}>

        {/* ✅ LEFT SIDE */}
        <div className={styles.left}>

          <div className={styles.image}>
            <img src="images/images_files/faq-image.jpg" alt="faq"/>
          </div>

          {/* ✅ UPDATED OVERLAY CARD */}
          <div className={styles.overlay}>

            <div className={styles.iconBox}>
              <div className={styles.iconMain}>?</div>
              <div className={styles.iconBg}></div>
            </div>

            <h3>
              Knowledge That <br /> Supports Your Research
            </h3>

            <a href="#" className={styles.phone}>
              +123 456 789
            </a>

          </div>

        </div>

        {/* ✅ RIGHT SIDE */}
        <div className={styles.right}>

          <span className={styles.tag}>
            ● Frequently Asked Questions
          </span>

          <h2>
            Answers to your scientific <br />
            <span>research questions</span>
          </h2>

          {/* ✅ ACCORDION */}
          <div className={styles.accordion}>

            {faqs.map((item, index) => (
              <div
                key={index}
                className={`${styles.item} ${
                  active === index ? styles.active : ""
                }`}
              >

                {/* QUESTION */}
                <div
                  className={styles.question}
                  onClick={() =>
                    setActive(active === index ? null : index)
                  }
                >
                  <h4>
                    {index + 1}. {item.question}
                  </h4>

                  <span className={styles.icon}>
                    {active === index ? "▲" : "▼"}
                  </span>
                </div>

                {/* ANSWER */}
                {active === index && (
                  <p className={styles.answer}>
                    {item.answer}
                  </p>
                )}

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default FAQ;
