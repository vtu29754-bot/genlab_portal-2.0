import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
/* =========================================================
   GENLAB HOMEPAGE 14.0 — React JSX Version
   Self-contained: CSS injected via <style>, FontAwesome +
   Google Fonts via CDN links injected at runtime.
   Changes from 13.0: removed Emergency Support bar section;
   redesigned footer with hexagon-pattern background and
   SVG branches map graphic replacing the static image.
   ========================================================= */

const IMG = {
  logo: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/logo.svg",
  heroBg: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/hero-bg.jpg",
  flask: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/about-flask-image.png",
  about: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/about-us-image.jpg",
  author1: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/author-1.jpg",
  author2: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/author-2.jpg",
  author3: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/author-3.jpg",
  author4: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/author-4.jpg",
  whatWeDo: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/what-we-do-image.png",
  whyVideo: "https://demo.awaikenthemes.com/assets/videos/genlab-why-choose-video.mp4",
  why1: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/why-choose-us-image-1.jpg",
  why2: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/why-choose-us-image-2.jpg",
  why3: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/why-choose-us-image-3.jpg",
  case1: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/case-study-image-1.jpg",
  case2: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/case-study-image-2.jpg",
  case3: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/case-study-image-3.jpg",
  ctaBox: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/cta-box-image.jpg",
  faq: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/faq-image.jpg",
  post1: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/post-1.jpg",
  post2: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/post-2.jpg",
  post3: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/post-3.jpg",
  branches: "https://demo.awaikenthemes.com/genlab/wp-content/uploads/2026/02/footer-branch-image.png",
};

/* ---------- Small reusable hook: reveal-on-scroll ---------- */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

/* ---------- Branches Map SVG (decorative) ---------- */
function BranchesMap() {
  return (
    <div className="branches-map">
      <svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M18,55 q6,-14 22,-16 q10,-1 14,7 q8,-6 18,-2 q12,5 8,16 q14,-4 20,4 q6,8 -2,14 q16,2 18,12 q2,9 -10,11 q-18,3 -32,-3 q-10,7 -24,3 q-9,-3 -10,-12 q-14,1 -22,-8 q-7,-8 -2,-16 q-8,-3 -8,-12 q0,-4 8,4 z"
          fill="rgba(255,255,255,0.10)"
        />
        <path
          d="M150,40 q10,-10 26,-8 q14,2 18,14 q12,-2 20,6 q7,7 0,15 q10,4 9,14 q-1,10 -13,11 q-20,2 -34,-6 q-12,6 -24,0 q-10,-5 -9,-15 q-12,-2 -14,-13 q-2,-10 8,-14 q-4,-8 4,-12 q5,-3 9,8 z"
          fill="rgba(255,255,255,0.10)"
        />
        <path
          d="M60,95 q8,-6 16,-2 q6,3 4,10 q8,2 6,10 q-2,7 -11,7 q-12,1 -18,-6 q-6,-7 0,-14 q-5,-4 3,-5 z"
          fill="rgba(255,255,255,0.10)"
        />
        <path
          className="pin-glow"
          d="M118,30 a12,12 0 0 1 12,12 c0,8 -12,22 -12,22 s-12,-14 -12,-22 a12,12 0 0 1 12,-12 z"
          fill="#13E0B9"
        />
        <circle className="pin-glow" cx="118" cy="42" r="4.5" fill="#0a3645" />
        <path
          d="M60,65 a10,10 0 0 1 10,10 c0,7 -10,18 -10,18 s-10,-11 -10,-18 a10,10 0 0 1 10,-10 z"
          fill="#ffffff"
        />
        <path
          d="M205,48 a10,10 0 0 1 10,10 c0,7 -10,18 -10,18 s-10,-11 -10,-18 a10,10 0 0 1 10,-10 z"
          fill="#ffffff"
        />
        <path
          d="M85,101 a9,9 0 0 1 9,9 c0,6 -9,16 -9,16 s-9,-10 -9,-16 a9,9 0 0 1 9,-9 z"
          fill="#ffffff"
        />
        <path
          d="M165,86 a9,9 0 0 1 9,9 c0,6 -9,16 -9,16 s-9,-10 -9,-16 a9,9 0 0 1 9,-9 z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

/* ---------- Generic Anim wrapper component ---------- */
function Anim({ as: Tag = "div", variant = "", delay = 0, className = "", style = {}, children, ...rest }) {
  const [ref, visible] = useReveal();
  const cls = ["anim", variant, visible ? "visible" : "", className].filter(Boolean).join(" ");
  return (
    <Tag ref={ref} className={cls} style={{ animationDelay: `${delay}s`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Animated counter ---------- */
function Counter({ target, suffix = "" }) {
  const [ref, visible] = useReveal();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const step = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      setVal(current);
    }, 50);
    return () => clearInterval(interval);
  }, [visible, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* ---------- Animated skill bar ---------- */
function SkillBar({ label, pct }) {
  const [ref, visible] = useReveal();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const interval = setInterval(() => {
      current += 2;
      if (current >= pct) {
        current = pct;
        clearInterval(interval);
      }
      setDisplay(current);
    }, 35);
    return () => clearInterval(interval);
  }, [visible, pct]);

  return (
    <div className="skill-bar-wrap" ref={ref}>
      <label>
        {label} <span className="skill-pct">{display}%</span>
      </label>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: visible ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}

/* ---------- FAQ Accordion ---------- */
const FAQ_ITEMS = [
  {
    q: "What types of laboratory services do you offer?",
    a: "All results are obtained using validated methods, advanced instruments, and standardized protocols to ensure accuracy, reproducibility.",
  },
  {
    q: "How accurate are your test results?",
    a: "All results are obtained using validated methods, advanced instruments, and standardized protocols to ensure accuracy, reproducibility.",
  },
  {
    q: "What industries do you support?",
    a: "All results are obtained using validated methods, advanced instruments, and standardized protocols to ensure accuracy, reproducibility.",
  },
  {
    q: "Do you support custom research projects?",
    a: "All results are obtained using validated methods, advanced instruments, and standardized protocols to ensure accuracy, reproducibility.",
  },
];

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div style={{ marginTop: "32px" }}>
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div className="accordion-item" key={i}>
            <button
              className={`accordion-button-g${isOpen ? " open" : ""}`}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              {item.q}
              <i className="fas fa-chevron-circle-down"></i>
            </button>
            <div className={`accordion-body-g${isOpen ? " show" : ""}`}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Appointment Form ---------- */
function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      formRef.current?.reset();
    }, 3000);
  };

  return (
    <form id="appointmentForm" ref={formRef} onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group-g">
          <input type="text" className="form-control-g" placeholder="First Name*" required />
        </div>
        <div className="form-group-g">
          <input type="text" className="form-control-g" placeholder="Last Name*" required />
        </div>
      </div>
      <div className="form-group-g">
        <input type="email" className="form-control-g" placeholder="E-mail Address*" required />
      </div>
      <div className="form-group-g">
        <input type="text" className="form-control-g" placeholder="Phone no. *" required />
      </div>
      <div className="form-row">
        <div className="form-group-g">
          <select className="form-control-g" defaultValue="">
            <option value="">Select a Services</option>
            <option>Diagnostic Testing</option>
            <option>Laboratory Analysis</option>
            <option>Industrial Testing</option>
            <option>Clinical Laboratory Testing</option>
            <option>Chemical &amp; Analytical Testing</option>
            <option>Molecular Biology &amp; Genetics</option>
          </select>
        </div>
        <div className="form-group-g">
          <input type="date" className="form-control-g" />
        </div>
      </div>
      <button
        type="submit"
        className="btn-submit"
        style={submitted ? { background: "linear-gradient(135deg,#1dd698,#0e9c7a)" } : {}}
      >
        {submitted ? "✓ Appointment Booked!" : "Make An Appointment"}
      </button>
    </form>
  );
}

/* ---------- Magnetic button hover wrapper ---------- */
function Magnetic({ as: Tag = "a", className = "", children, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.25}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <Tag ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}

/* ============================ HEADER ============================ */
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="header-inner">
        <div className="site-logo">
          <a href="#">
            <img src={IMG.logo} alt="Genlab Logo" />
          </a>
        </div>
        <nav className="main-nav">
          <ul>
            <li className="active has-dropdown">
              <a href="#">
                Home{" "}
                <span className="chevron">
                  <i className="fas fa-chevron-down"></i>
                </span>
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>
                About Us
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>
                Services
              </a>
            </li>
            <li>
              <a href="#blog" onClick={(e) => handleNavClick(e, "#blog")}>
                Blog
              </a>
            </li>
            <li className="has-dropdown">
              <a href="#">
                Pages{" "}
                <span className="chevron">
                  <i className="fas fa-chevron-down"></i>
                </span>
              </a>
            </li>
            <li>
              <a href="#appointment" onClick={(e) => handleNavClick(e, "#appointment")}>
                Contact Us
              </a>
            </li>
            <li>
              <Link to="/donate">Donate</Link>
            </li>
          </ul>
        </nav>
        <Magnetic
          as={Link}
          to="/donate"
          className="btn-book"
        >
          Donate Now
          <span className="arrow-icon">
            <i
            className="fas fa-arrow-up-right-from-square"
            style={{ fontSize: "10px" }}
            ></i>
          </span>
        </Magnetic>
      </div>
    </header>
  );
}

/* ============================ HERO ============================ */
function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (hero) {
        const offset = Math.min(window.scrollY * 0.25, 120);
        hero.style.backgroundPositionY = `calc(50% + ${offset}px)`;
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="hero-section"
      ref={heroRef}
      style={{ backgroundImage: `url('${IMG.heroBg}')` }}
    >
      <div className="hero-inner">
        <Anim as="p" className="hero-label">
          Science That Drives Real Progress
        </Anim>
        <Anim as="h1" className="hero-title" delay={0.1}>
          Precision science for a <br />
          <span>better tomorrow</span>
        </Anim>
        <Anim as="p" className="hero-desc" delay={0.2}>
          Our laboratory is committed to advancing scientific research with, innovation, and
          cutting-edge technology. Through precise analysis and expert methodologies, we deliver
          results that support better healthcare.
        </Anim>
        <Anim as="ul" className="hero-list" delay={0.3}>
          <li>
            <i className="fas fa-check-circle"></i> Advanced Laboratory Testing
          </li>
          <li>
            <i className="fas fa-check-circle"></i> Cutting-Edge Research Solutions
          </li>
        </Anim>
        <Anim as="div" className="hero-btns" delay={0.4}>
          <Magnetic as="a" href="#appointment" className="btn-primary-g">
            <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "12px" }}></i>
            Get Started Today
          </Magnetic>
          <div className="video-btn">
            <div className="play-circle">
              <i className="fas fa-play"></i>
            </div>
            <span>Watch Video</span>
          </div>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ ABOUT ============================ */
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <Anim variant="left" className="about-img-wrap">
          <img src={IMG.about} alt="About Us" />
          <div className="about-badge">
            <img src={IMG.author1} alt="Savannah Nguyen" />
            <div className="badge-info">
              <h4>Savannah Nguyen</h4>
              <p>Medical Assistant</p>
            </div>
          </div>
        </Anim>
        <Anim variant="right" delay={0.2}>
          <span className="section-label">About Our Laboratory</span>
          <h2 className="section-title">
            Bridging theory &amp; applied <span>scientific research</span>
          </h2>
          <p className="section-desc">
            We take scientific theories and turn them into real-world solutions. Through accurate
            testing, experimentation, and analysis.
          </p>
          <div className="icon-box-small">
            <div className="ib-icon">
              <i className="fas fa-flask"></i>
            </div>
            <div>
              <h4>Our Mission</h4>
              <p>Our mission is validate conduct high accuracy experimentation.</p>
            </div>
          </div>
          <div className="icon-box-small">
            <div className="ib-icon">
              <i className="fas fa-gem"></i>
            </div>
            <div>
              <h4>Our Vision</h4>
              <p>Our vision is validate conduct high accuracy experimentation.</p>
            </div>
          </div>
          <Magnetic as={Link} to="/about" className="btn-outline-g">
            <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "12px" }}></i>
            More About Us
          </Magnetic>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ SERVICES ============================ */
const SERVICES = [
  { icon: "fa-vial", title: "Diagnostic Testing" },
  { icon: "fa-flask", title: "Laboratory Analysis" },
  { icon: "fa-industry", title: "Industrial Testing" },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-inner">
        <Anim variant="zoom" className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title section-title-white">
            Excellence in laboratory testing <span>research services</span>
          </h2>
        </Anim>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <Anim key={s.title} className="service-card" delay={i * 0.1}>
              <div className="service-icon">
                <i className={`fas ${s.icon}`}></i>
              </div>
              <h3>{s.title}</h3>
              <p>We offer a wide range of diagnostic tests designed to give clear, actionable results.</p>
              <a href="#" className="read-more-link">
                Read More <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "11px" }}></i>
              </a>
            </Anim>
          ))}
        </div>
        <Anim className="services-footer">
          <span
            style={{
              background: "var(--gradient)",
              color: "#fff",
              padding: "7px 20px",
              borderRadius: "20px",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            Free
          </span>
          <p>
            Begin your path to total relaxation today. <a href="#">Book Your Free Eye Care Testing!</a>
          </p>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ WHAT WE DO ============================ */
function WhatWeDo() {
  return (
    <section className="what-section">
      <div className="what-inner">
        <Anim>
          <span className="section-label">What We Do</span>
          <h2 className="section-title">
            Pioneering research for a <span>smarter future</span>
          </h2>
          <p className="section-desc">
            We use science and research to create better, smarter solutions for the
            future—making life easier, industries stronger, and technology more efficient.
          </p>
          <SkillBar label="Safety Compliance" pct={90} />
          <div className="counters-grid">
            <div className="counter-item">
              <div className="counter-icon">
                <i className="fas fa-globe"></i>
              </div>
              <div>
                <div className="counter-num">
                  <Counter target={80} />%
                </div>
                <div className="counter-label">Global collaboration</div>
              </div>
            </div>
            <div className="counter-item">
              <div className="counter-icon">
                <i className="fas fa-headset"></i>
              </div>
              <div>
                <div className="counter-num">
                  <Counter target={24} />
                  /7
                </div>
                <div className="counter-label">Emergency Support</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap", marginTop: "10px" }}>
            <Magnetic as="a" href="#appointment" className="btn-primary-g">
              <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "12px" }}></i>
              Book Appointment
            </Magnetic>
            <div className="call-box">
              <i className="fas fa-phone"></i>
              <div>
                <div className="call-label">Call Us!</div>
                <div className="call-num">+123 456 789</div>
              </div>
            </div>
          </div>
        </Anim>
        <Anim variant="zoom" delay={0.2} className="what-img-wrap">
          <div className="what-img-ring"></div>
          <img src={IMG.whatWeDo} alt="What We Do" />
          <div className="what-author-badge">
            <img src={IMG.author1} alt="Robert Fox" />
            <div>
              <h4>Robert Fox</h4>
              <p>CEO &amp; Founders</p>
            </div>
          </div>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ WHY CHOOSE US ============================ */
function WhyChooseUs() {
  return (
    <section className="why-section">
      <video className="why-video-bg" autoPlay muted loop playsInline>
        <source src={IMG.whyVideo} type="video/mp4" />
      </video>
      <div className="why-overlay"></div>
      <div className="why-inner">
        <div className="why-header">
          <span
            className="section-label"
            style={{ background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "#fff" }}
          >
            Why Choose Us
          </span>
          <h2 className="section-title section-title-white">
            Why our scientific <span>expertise</span>
          </h2>
          <p>
            Our team combines domain knowledge, validated methodologies, and specialized
            laboratory techniques to produce data of high scientific integrity.
          </p>
        </div>

        <div className="why-bento">
          {/* Column 1 */}
          <div className="why-col">
            <img src={IMG.why1} alt="Laboratory microscope" className="why-img" style={{ height: "300px" }} />
            <div className="why-stat-card">
              <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                <div style={{ position: "relative", width: "72px", height: "72px", flexShrink: 0 }}>
                  <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="4"
                      strokeDasharray="188.5"
                      strokeDashoffset="47.1"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    75%
                  </div>
                </div>
                <div style={{ fontSize: "17px", fontWeight: 700, color: "#fff", lineHeight: 1.35 }}>
                  High-Accuracy
                  <br />
                  Test Results
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="why-col">
            <img src={IMG.why2} alt="Scientist analyzing samples" className="why-img" style={{ height: "340px" }} />
            <div className="why-stat-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <span style={{ fontSize: "16px", fontWeight: 600, color: "#fff" }}>Safety Compliance</span>
                <span style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>90%</span>
              </div>
              <div style={{ height: "7px", background: "rgba(255,255,255,0.12)", borderRadius: "4px", overflow: "hidden" }}>
                <div className="skill-fill" style={{ width: "90%", height: "100%", borderRadius: "4px" }} />
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="why-col">
            <div className="why-stat-card">
              <div style={{ color: "var(--primary)", fontSize: "32px", marginBottom: "4px" }}>
                <i className="fas fa-flask"></i>
              </div>
              <div className="stat-num">99.9%</div>
              <p className="stat-desc">
                High-end analytical instruments deliver near-perfect precision in measurement.
              </p>
            </div>
            <img src={IMG.why3} alt="Laboratory glassware" className="why-img" style={{ height: "220px" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ CASE STUDY ============================ */
const CASES = [
  { img: IMG.case1, cat: "Biotech", title: "Product Performance Validation" },
  { img: IMG.case2, cat: "Medical", title: "Drug Compound Screening" },
  { img: IMG.case3, cat: "Environmental", title: "Environmental Impact Assessment" },
];

function CaseStudy() {
  return (
    <section className="case-section" id="case-study">
      <div className="case-inner">
        <Anim variant="zoom" className="section-header">
          <span className="section-label">Case Study</span>
          <h2 className="section-title">
            Real research success stories <span>proven results</span>
          </h2>
        </Anim>
        <div className="case-grid">
          {CASES.map((c, i) => (
            <Anim key={c.title} className="case-card" delay={i * 0.1}>
              <img src={c.img} alt={c.title} />
              <div className="case-overlay"></div>
              <div className="case-body">
                <div className="case-cats">
                  <span className="case-cat">{c.cat}</span>
                </div>
                <h4>{c.title}</h4>
              </div>
            </Anim>
          ))}
        </div>
        <Anim className="working-hours-bar">
          <i className="fas fa-phone"></i>
          <p>
            <strong>Working Hours:</strong> Monday–Saturday, 9:00 AM – 7:00 PM
          </p>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ KEY FEATURES ============================ */
const FEATURES = [
  { icon: "fa-vial", title: "High-Precision Testing" },
  { icon: "fa-flask", title: "Evidence-Based Research" },
  { icon: "fa-dna", title: "Trusted Data Analysis" },
];

function KeyFeatures() {
  return (
    <section className="features-section">
      <div className="features-inner">
        <Anim variant="zoom" className="features-header">
          <span className="section-label">Key Feature</span>
          <h2 className="section-title section-title-white">
            Discover key features driving <span>scientific innovation</span>
          </h2>
        </Anim>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <Anim key={f.title} className="feature-item" delay={i * 0.1}>
              <div className="feature-icon">
                <i className={`fas ${f.icon}`}></i>
              </div>
              <div>
                <h4>{f.title}</h4>
                <p>Our precision testing methods industries verify performance across all research disciplines.</p>
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ CONTACT CTA ============================ */
function ContactCta() {
  return (
    <section className="contact-cta-section">
      <div className="contact-cta-inner">
        <Anim variant="zoom" className="contact-cta-card">
          <img src={IMG.ctaBox} alt="Laboratory Expert" className="contact-cta-img" />
          <div className="contact-cta-body">
            <span className="section-label">Contact Us</span>
            <h2>
              Get in touch <span>with expert</span>
            </h2>
            <p>
              Contact our experts to get answers, request services, or learn how our lab can
              support your research and testing needs.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
              <Magnetic as="a" href="#appointment" className="btn-primary-g">
                <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "12px" }}></i>
                Book Appointment
              </Magnetic>
              <div className="call-box" style={{ background: "#f4f6fa" }}>
                <i className="fas fa-phone" style={{ color: "var(--primary)" }}></i>
                <div>
                  <div className="call-label" style={{ color: "#888" }}>
                    Call Us!
                  </div>
                  <div className="call-num" style={{ color: "#0a0f1e" }}>
                    +123 456 789
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ PRICING ============================ */
const PLANS = [
  {
    icon: "fa-layer-group",
    name: "Starter Plan",
    price: 599,
    popular: false,
  },
  {
    icon: "fa-bag-shopping",
    name: "Professional Plan",
    price: 899,
    popular: true,
  },
  {
    icon: "fa-gem",
    name: "Advanced Plan",
    price: 999,
    popular: false,
  },
];

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-inner">
        <Anim variant="zoom" className="section-header">
          <span className="section-label">Pricing Plan</span>
          <h2 className="section-title">
            Flexible pricing options tailored <span>to your needs</span>
          </h2>
        </Anim>
        <div className="pricing-grid">
          {PLANS.map((p, i) => (
            <Anim
              key={p.name}
              className={`pricing-card${p.popular ? " popular" : ""}`}
              delay={i * 0.1}
            >
              {p.popular && <span className="popular-badge">POPULAR</span>}
              <div className="pricing-plan-name">
                <i className={`fas ${p.icon}`}></i>
                <h3>{p.name}</h3>
              </div>
              <p className="pricing-plan-desc">
                Ideal for small-scale research projects or preliminary testing.
              </p>
              <div className="pricing-price">
                <span className="currency">₹</span>
                <span className="amount">{p.price}</span>
                <span className="period">/Month</span>
              </div>
              <p style={{ fontSize: "15px", fontWeight: 700, color: "#333", marginBottom: "12px" }}>
                What Included Feature:
              </p>
              <ul className="pricing-features">
                <li>
                  <i className="fas fa-check-circle"></i> Comprehensive laboratory testing
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Regulatory compliance assistance
                </li>
                <li>
                  <i className="fas fa-check-circle"></i> Unlimited sample processing
                </li>
              </ul>
              <a href="#" className={`btn-plan ${p.popular ? "btn-plan-filled" : "btn-plan-outline"}`}>
                Choose A Plan
              </a>
            </Anim>
          ))}
        </div>
        <Anim className="pricing-perks">
          <div className="perk-item">
            <i className="fas fa-calendar-check"></i> Get 30 day free trial
          </div>
          <div className="perk-item">
            <i className="fas fa-circle-dollar-to-slot"></i> No any hidden fee pay
          </div>
          <div className="perk-item">
            <i className="fas fa-clock"></i> You can cancel anytime
          </div>
        </Anim>
      </div>
    </section>
  );
}

/* ============================ TESTIMONIALS ============================ */
const TESTIMONIALS = [
  { img: IMG.author4, name: "Eleanor Hayes", role: "Research Scientist, Biotech" },
  { img: IMG.author2, name: "Daniel Brooks", role: "Product Manager, Pharma" },
  { img: IMG.author3, name: "Olivia Carter", role: "R&D Lead, Chemical Industry" },
];

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-inner">
        <Anim variant="zoom" className="testimonials-top">
          <span className="section-label">Our Testimonials</span>
          <h2 className="section-title">
            Voices from <span>our customers</span>
          </h2>
          <p>
            Hear genuine insights from clients who rely on our laboratory services for accurate
            testing, data-driven solutions, and research support.
          </p>
        </Anim>
        <div className="testi-slider">
          {TESTIMONIALS.map((t, i) => (
            <Anim key={t.name} className="testi-card" delay={i * 0.1}>
              <div className="testi-stars">★★★★★</div>
              <p>
                "The level of scientific support and data reporting expectations. Their services
                helped validate our product for regulatory approval."
              </p>
              <div className="testi-author">
                <img src={t.img} alt={t.name} />
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                </div>
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ FAQ ============================ */
function Faq() {
  return (
    <section className="faq-section" id="faq">
      <div className="faq-inner">
        <Anim variant="left" className="faq-img-wrap">
          <img src={IMG.faq} alt="FAQ" />
          <div className="faq-badge">
            <span
              className="faq-badge-icon"
              style={{
                background: "var(--gradient)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "44px",
              }}
            >
              💬
            </span>
            <h4>Knowledge That Supports Your Research</h4>
            <a href="tel:123456789">+123 456 789</a>
          </div>
        </Anim>
        <Anim variant="right" delay={0.2}>
          <span className="section-label">Frequently Asked Questions</span>
          <h2 className="section-title">
            Answers to your scientific <span>research questions</span>
          </h2>
          <FaqAccordion />
        </Anim>
      </div>
    </section>
  );
}

/* ============================ APPOINTMENT ============================ */
function Appointment() {
  return (
    <section className="appointment-section" id="appointment">
      <div className="appointment-inner">
        <div className="appointment-box">
          <div className="appointment-info">
            <span className="section-label">Book an Appointment</span>
            <h2 className="section-title" style={{ color: "#fff", fontSize: "36px" }}>
              Book research testing <span>appointment</span>
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
              ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <div className="hours-info">
              <i className="fas fa-phone"></i>
              <p>
                <strong style={{ color: "#fff" }}>Working Hours:</strong> Monday–Saturday, 9:00 AM – 7:00 PM
              </p>
            </div>
          </div>
          <div className="appointment-form-wrap">
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ BLOG ============================ */
const BLOG_POSTS = [
  { img: IMG.post1, title: "Advancements In Modern Laboratory Testing Methods" },
  { img: IMG.post2, title: "Ensuring Accuracy And Quality In Scientific Research" },
  { img: IMG.post3, title: "The Role Of Laboratory Science In Healthcare Innovation" },
];

function Blog() {
  return (
    <section className="blog-section" id="blog">
      <div className="blog-inner">
        <Anim variant="zoom" className="section-header">
          <span className="section-label">Latest Blog</span>
          <h2 className="section-title">
            Latest insights from real <span>laboratory science</span>
          </h2>
        </Anim>
        <div className="blog-grid">
          {BLOG_POSTS.map((p, i) => (
            <Anim key={p.title} className="blog-card" delay={i * 0.1}>
              <img src={p.img} alt={p.title} />
              <div className="blog-body">
                <h3>{p.title}</h3>
                <a href="#" className="read-more-link">
                  Read More <i className="fas fa-arrow-up-right-from-square" style={{ fontSize: "11px" }}></i>
                </a>
              </div>
            </Anim>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ FOOTER ============================ */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <a href="#">
            <img
              src={IMG.logo}
              alt="Genlab"
              className="footer-logo-img"
              style={{ height: "38px", marginBottom: "18px", display: "block", filter: "brightness(0) invert(1)" }}
            />
          </a>
          <p className="footer-desc">
            We are a trusted laboratory and scientific research service provider committed to
            accuracy, reliability, and innovation.
          </p>
          <div className="social-links">
            <a href="#" className="social-link">
              <i className="fab fa-pinterest-p"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-x-twitter"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="social-link">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Quick Links</h3>
          <div className="footer-links">
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Our Services</a>
              </li>
              <li>
                <a href="#">Our Blogs</a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Working Hours</h3>
          <ul className="hours-list">
            <li>Mon - Fri: 09AM - 06PM</li>
            <li>Saturday: 10AM - 02PM</li>
            <li>Sunday : Closed</li>
          </ul>
        </div>
        <div>
          <h3 className="footer-heading">Our Branches</h3>
          <BranchesMap />
        </div>
      </div>
      <div className="footer-inner" style={{ gridTemplateColumns: "1fr", marginBottom: 0, paddingTop: 0 }}>
        <div
          style={{
            display: "flex",
            gap: "50px",
            flexWrap: "wrap",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            paddingTop: "30px",
            paddingBottom: "36px",
          }}
        >
          <div className="footer-contact-item" style={{ marginBottom: 0 }}>
            <i className="fas fa-phone"></i>
            <a href="tel:+123456789">+123 456 789</a>
          </div>
          <div className="footer-contact-item" style={{ marginBottom: 0 }}>
            <i className="fas fa-envelope"></i>
            <a href="mailto:info@domainname.com">info@domainname.com</a>
          </div>
          <div className="footer-contact-item" style={{ marginBottom: 0 }}>
            <i className="fas fa-location-dot"></i>
            <p>456 Science Park Road, City</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          Copyright © 2026 <a href="#">Genlab</a>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* ============================ FONT / ICON LOADER ============================ */
function useExternalAssets() {
  useEffect(() => {
    const links = [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Playfair+Display:ital,wght@0,700;1,700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
      },
    ];
    const created = [];
    links.forEach((l) => {
      const exists = document.querySelector(`link[href="${l.href}"]`);
      if (exists) return;
      const tag = document.createElement("link");
      tag.rel = l.rel;
      tag.href = l.href;
      if (l.crossOrigin) tag.crossOrigin = l.crossOrigin;
      document.head.appendChild(tag);
      created.push(tag);
    });
    return () => created.forEach((t) => document.head.removeChild(t));
  }, []);
}

/* ============================ MAIN APP ============================ */
export default function GenlabHomepage14() {
  useExternalAssets();

  return (
    <div className="genlab-root">
      <style>{CSS}</style>
      <Header />
      <Hero />
      <About />
      <Services />
      <WhatWeDo />
      <WhyChooseUs />
      <CaseStudy />
      <KeyFeatures />
      <ContactCta />
      <Pricing />
      <Testimonials />
      <Faq />
      <Appointment />
      <Blog />
      <Footer />
    </div>
  );
}

/* ============================ CSS ============================ */
const CSS = `
.genlab-root {
  --primary: #13E0B9;
  --secondary: #116DAD;
  --dark: #0a0f1e;
  --dark2: #0d1526;
  --text-light: #c8d0e0;
  --accent: #13E0B9;
  --gradient: linear-gradient(135deg, #13E0B9 0%, #116DAD 100%);
  font-family: 'Poppins', 'Segoe UI', sans-serif;
  color: #333;
  overflow-x: hidden;
}
.genlab-root * { box-sizing: border-box; }
.genlab-root .section-title span, .genlab-root .hero-title span { font-family: 'Playfair Display', Georgia, serif; font-style: italic; }

/* HEADER */
.genlab-root .site-header {
  position: fixed; top: 0; left: 0; width: 100%; z-index: 1000;
  background: rgba(5,10,25,0.45); backdrop-filter: blur(12px);
  padding: 18px 0; border-bottom: 1px solid rgba(255,255,255,0.08);
  transition: padding 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
}

.genlab-root .site-header.scrolled { padding: 11px 0; background: rgba(10,15,30,0.98); box-shadow: 0 4px 20px rgba(0,0,0,0.3); }
.genlab-root .header-inner { display: flex; align-items: center; justify-content: space-between; max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .site-logo img { height: 48px; transition: transform 0.35s ease; }
.genlab-root .site-logo img:hover { transform: scale(1.06) rotate(-1deg); }
.genlab-root .main-nav ul { list-style: none; display: flex; gap: 32px; margin: 0; padding: 0; }
.genlab-root .main-nav ul li a { color: #fff; text-decoration: none; font-size: 16px; font-weight: 500; transition: color 0.3s; letter-spacing: 0.2px; position: relative; padding-bottom: 4px; }
.genlab-root .main-nav ul li a::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0; height: 2px; background: var(--gradient); transition: width 0.35s ease; }
.genlab-root .main-nav ul li a:hover::after { width: 100%; }
.genlab-root .main-nav ul li a:hover, .genlab-root .main-nav ul li.active a { color: var(--primary); }
.genlab-root .main-nav ul li.has-dropdown > a::after { display: none; }
.genlab-root .main-nav ul li.has-dropdown > a .chevron { display: inline-block; margin-left: 4px; font-size: 11px; transition: transform 0.3s; }

.genlab-root .btn-book {
  background: var(--gradient); color: #fff; border: none; padding: 13px 28px;
  border-radius: 50px; font-size: 15px; font-weight: 600; cursor: pointer;
  text-decoration: none; display: flex; align-items: center; gap: 8px; transition: all 0.3s;
  position: relative; overflow: hidden;
}
.genlab-root .btn-book .arrow-icon {
  width: 26px; height: 26px; background: rgba(255,255,255,0.2); border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-size: 11px;
}
.genlab-root .btn-book:hover { opacity: 0.92; color: #fff; transform: translateY(-2px); box-shadow: 0 8px 22px rgba(19,224,185,0.45); }

/* HERO */
.genlab-root .hero-section {
  min-height: 100vh; display: flex; align-items: center;
  background-position: center center; background-repeat: no-repeat; background-size: cover;
  position: relative; padding: 120px 0 80px; overflow: hidden;
}
.genlab-root .hero-section::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg,
    rgba(5,10,25,0.92) 0%,
    rgba(5,10,25,0.80) 32%,
    rgba(5,10,25,0.35) 60%,
    rgba(5,10,25,0.08) 100%
  );
}
.genlab-root .hero-inner { position: relative; z-index: 2; max-width: 1280px; margin: 0; padding: 0 30px 0 60px; text-align: left; }
.genlab-root .hero-label { 
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25);
  border-radius: 20px; padding: 6px 16px;
  font-size: 14px; font-weight: 600; color: #fff;
  margin-bottom: 18px;
}
.genlab-root .hero-label::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--primary); display: inline-block; }
.genlab-root .hero-title { font-size: clamp(42px,5.5vw,76px); color: #fff; font-weight: 700; line-height: 1.12; margin-bottom: 24px; max-width: 700px; }
.genlab-root .hero-title span { color: #fff; font-family: 'Playfair Display', Georgia, serif; font-style: italic; font-weight: 700; }
.genlab-root .hero-desc { color: rgba(255,255,255,0.85); font-size: 17px; line-height: 1.85; max-width: 540px; margin-bottom: 32px; }
.genlab-root .hero-list { list-style: none; padding: 0; margin-bottom: 40px; display: flex; flex-wrap: wrap; gap: 12px 32px; }
.genlab-root .hero-list li { color: #fff; font-size: 16px; display: flex; align-items: center; gap: 10px; }
.genlab-root .hero-list li i { color: var(--primary); font-size: 20px; }
.genlab-root .hero-btns { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.genlab-root .btn-primary-g {
  background: var(--gradient); color: #fff; padding: 15px 32px; border-radius: 6px;
  font-weight: 600; font-size: 16px; text-decoration: none; display: flex; align-items: center; gap: 10px;
  transition: all 0.3s; position: relative; overflow: hidden;
}
.genlab-root .btn-primary-g::before {
  content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
  transform: skewX(-20deg);
}
.genlab-root .btn-primary-g:hover::before { animation: shine 0.9s ease; }
.genlab-root .btn-primary-g:hover { opacity: 0.92; color: #fff; transform: translateY(-3px); box-shadow: 0 10px 24px rgba(19,224,185,0.3); }
.genlab-root .video-btn { display: flex; align-items: center; gap: 14px; color: #fff; text-decoration: none; font-size: 16px; }
.genlab-root .play-circle {
  width: 58px; height: 58px; border-radius: 50%; background: rgba(19,224,185,0.15);
  border: 2px solid var(--primary); display: flex; align-items: center; justify-content: center;
  color: var(--primary); font-size: 19px; transition: background 0.3s; cursor: pointer;
  position: relative;
}
.genlab-root .play-circle::after {
  content: ''; position: absolute; inset: -2px; border-radius: 50%;
  border: 2px solid var(--primary); animation: pulseRing 2.2s ease-out infinite;
}
.genlab-root .play-circle:hover { background: rgba(19,224,185,0.3); transform: scale(1.08); }

/* ABOUT */
.genlab-root .about-section { padding: 100px 0; background: #fff; }
.genlab-root .about-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: center; }
.genlab-root .about-img-wrap { position: relative; overflow: hidden; border-radius: 16px; }
.genlab-root .about-img-wrap img { width: 100%; border-radius: 16px; display: block; transition: transform 0.6s ease; }
.genlab-root .about-img-wrap:hover img { transform: rotate(0.5deg); }
.genlab-root .about-badge {
  position: absolute; bottom: 40px; left: -30px;
  background: #fff; border-radius: 14px; padding: 18px 22px; box-shadow: 0 10px 40px rgba(0,0,0,0.12);
  display: flex; align-items: center; gap: 14px; z-index: 3;
  animation: floatY 4s ease-in-out infinite;
}
.genlab-root .about-badge img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
.genlab-root .about-badge .badge-info h4 { font-size: 15px; font-weight: 700; margin: 0; }
.genlab-root .about-badge .badge-info p { font-size: 13px; color: #888; margin: 0; }
.genlab-root .section-label { 
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(19,224,185,0.1); border: 1px solid rgba(19,224,185,0.2);
  border-radius: 20px; padding: 6px 16px;
  font-size: 14px; font-weight: 600; color: #0a0f1e;
  margin-bottom: 16px; letter-spacing: normal; text-transform: none;
  transition: letter-spacing 0.3s ease;
}
.genlab-root .section-label::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--primary); display: inline-block; flex-shrink: 0; }
.genlab-root .services-section .section-label, .genlab-root .features-section .section-label, .genlab-root .why-section .section-label, .genlab-root .appointment-section .section-label {
  background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); color: #fff;
}
.genlab-root .section-header:hover .section-label { letter-spacing: 4px; }
.genlab-root .section-title { font-size: clamp(32px,4vw,50px); font-weight: 700; line-height: 1.2; color: #0a0f1e; margin-bottom: 20px; }
.genlab-root .section-title span { color: var(--primary); }
.genlab-root .section-desc { color: #666; font-size: 17px; line-height: 1.85; margin-bottom: 30px; }
.genlab-root .icon-box-small { background: #f8fbff; border-radius: 12px; padding: 20px 22px; display: flex; align-items: flex-start; gap: 16px; margin-bottom: 16px; border: 1px solid #e8f0fb; transition: all 0.3s ease; }
.genlab-root .icon-box-small:hover { transform: translateX(6px); border-color: var(--primary); box-shadow: 0 10px 26px rgba(19,224,185,0.12); }
.genlab-root .icon-box-small .ib-icon { color: var(--primary); font-size: 24px; margin-top: 2px; flex-shrink: 0; transition: transform 0.3s ease; }
.genlab-root .icon-box-small:hover .ib-icon { transform: scale(1.2) rotate(-6deg); }
.genlab-root .icon-box-small h4 { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
.genlab-root .icon-box-small p { font-size: 14px; color: #777; margin: 0; }
.genlab-root .btn-outline-g {
  display: inline-flex; align-items: center; gap: 10px;
  border: 2px solid var(--primary); color: var(--primary);
  padding: 13px 30px; border-radius: 6px; font-weight: 600; text-decoration: none; font-size: 16px; transition: all 0.3s;
}
.genlab-root .btn-outline-g:hover { background: var(--primary); color: #fff; transform: translateY(-3px); box-shadow: 0 10px 22px rgba(19,224,185,0.3); }

/* SERVICES */
.genlab-root .services-section { padding: 100px 0; background: linear-gradient(180deg, #034D63 0%, #013A59 100%); }
.genlab-root .services-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .section-header { text-align: center; margin-bottom: 60px; }
.genlab-root .section-title-white { color: #fff; }
.genlab-root .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 40px; }
.genlab-root .service-card {
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px; padding: 34px 30px; transition: all 0.4s; cursor: pointer; position: relative; overflow: hidden;
}
.genlab-root .service-card::before {
  content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%;
  background: var(--gradient); transform: scaleY(0); transform-origin: top; transition: transform 0.4s ease;
}
.genlab-root .service-card:hover::before { transform: scaleY(1); }
.genlab-root .service-card:hover { background: rgba(19,224,185,0.08); border-color: rgba(19,224,185,0.3); transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.25); }
.genlab-root .service-icon { color: var(--primary); font-size: 36px; margin-bottom: 20px; display: inline-block; transition: transform 0.4s ease; }
.genlab-root .service-card:hover .service-icon { transform: scale(1.2) rotate(8deg); }
.genlab-root .service-card h3 { color: #fff; font-size: 21px; font-weight: 700; margin-bottom: 12px; }
.genlab-root .service-card p { color: var(--text-light); font-size: 15px; line-height: 1.7; margin-bottom: 20px; }
.genlab-root .read-more-link { color: var(--primary); font-size: 15px; font-weight: 600; text-decoration: none; display: flex; align-items: center; gap: 8px; transition: gap 0.3s ease; }
.genlab-root .read-more-link:hover { gap: 12px; }
.genlab-root .services-footer { background: rgba(255,255,255,0.04); border-radius: 12px; padding: 22px 28px; display: flex; align-items: center; justify-content: space-between; transition: background 0.3s ease; }
.genlab-root .services-footer:hover { background: rgba(19,224,185,0.08); }
.genlab-root .services-footer p { color: #fff; margin: 0; font-size: 16px; }
.genlab-root .services-footer a { color: var(--primary); font-weight: 700; text-decoration: underline; }

/* WHAT WE DO */
.genlab-root .what-section { padding: 100px 0; background: #f7f9fc; }
.genlab-root .what-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: center; }
.genlab-root .skill-bar-wrap { margin: 28px 0; }
.genlab-root .skill-bar-wrap label { font-size: 15px; font-weight: 600; color: #333; display: flex; justify-content: space-between; margin-bottom: 8px; }
.genlab-root .skill-track { height: 7px; background: #e0e5ef; border-radius: 4px; overflow: hidden; }
.genlab-root .skill-fill { height: 100%; background: var(--gradient); border-radius: 4px; width: 0; transition: width 1.5s ease; position: relative; overflow: hidden; }
.genlab-root .skill-fill::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent); animation: shimmer 2s linear infinite; }
.genlab-root .counters-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 28px 0; }
.genlab-root .counter-item { background: #fff; border-radius: 12px; padding: 22px; border: 1px solid #e8f0fb; display: flex; gap: 14px; align-items: center; transition: all 0.3s ease; }
.genlab-root .counter-item:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(0,0,0,0.08); border-color: var(--primary); }
.genlab-root .counter-icon { color: var(--primary); font-size: 32px; flex-shrink: 0; }
.genlab-root .counter-num { font-size: 32px; font-weight: 800; color: #0a0f1e; line-height: 1; }
.genlab-root .counter-num span { font-size: 15px; font-weight: 600; }
.genlab-root .counter-label { font-size: 14px; color: #777; margin-top: 2px; }
.genlab-root .what-img-wrap { position: relative; overflow: visible; border-radius: 16px; }
.genlab-root .what-img-wrap img { width: 100%; border-radius: 16px; display: block; max-height: 650px; object-fit: cover; transition: transform 0.6s ease; position: relative; z-index: 1; }
.genlab-root .what-img-ring {
  position: absolute; top: 50%; left: 50%;
  width: min(85%, 85vw, 480px); aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 14px solid transparent;
  border-top-color: var(--primary);
  border-left-color: var(--primary);
  z-index: 0;
  animation: spinRing 6s linear infinite;
  pointer-events: none;
}
@keyframes spinRing { 0% { transform: translate(-50%, -50%) rotate(0deg); } 100% { transform: translate(-50%, -50%) rotate(360deg); } }
.genlab-root .what-author-badge {
  position: absolute; bottom: -20px; left: 20px;
  background: #fff; border-radius: 12px; padding: 14px 20px; box-shadow: 0 8px 30px rgba(0,0,0,0.12);
  display: flex; align-items: center; gap: 12px;
  animation: floatY 4s ease-in-out infinite; z-index: 3;
}
.genlab-root .what-author-badge img { width: 46px; height: 46px; border-radius: 50%; }
.genlab-root .what-author-badge h4 { font-size: 15px; font-weight: 700; margin: 0; }
.genlab-root .what-author-badge p { font-size: 13px; color: #888; margin: 0; }

/* WHY CHOOSE US */
.genlab-root .why-section { padding: 100px 0; position: relative; overflow: hidden; }
.genlab-root .why-video-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
.genlab-root .why-overlay { position: absolute; inset: 0; background: rgba(5,10,25,0.82); z-index: 1; }
.genlab-root .why-inner { position: relative; z-index: 2; max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .why-header { text-align: center; max-width: 780px; margin: 0 auto 50px; }
.genlab-root .why-header p { color: var(--text-light); font-size: 16px; line-height: 1.8; margin-top: 14px; }
.genlab-root .why-bento { display: grid; grid-template-columns: 1fr 1.15fr 1fr; gap: 20px; align-items: start; }
.genlab-root .why-col { display: flex; flex-direction: column; gap: 20px; }
.genlab-root .why-img { border-radius: 14px; width: 100%; object-fit: cover; display: block; transition: filter 0.4s ease; }
.genlab-root .why-img:hover { filter: brightness(1.08); }
.genlab-root .why-stat-card {
  background: rgba(255,255,255,0.08); backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; padding: 24px;
  transition: transform 0.3s ease;
}
.genlab-root .why-stat-card:hover { transform: translateY(-4px); }
.genlab-root .why-stat-card .stat-num { font-size: 42px; font-weight: 800; color: #fff; line-height: 1; margin: 12px 0 8px; }
.genlab-root .why-stat-card .stat-desc { font-size: 14px; color: rgba(255,255,255,0.7); line-height: 1.6; }
.genlab-root .call-box { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.08); border-radius: 10px; padding: 13px 20px; transition: all 0.3s ease; }
.genlab-root .call-box:hover { background: rgba(19,224,185,0.15); transform: translateY(-3px); }
.genlab-root .call-box i { color: var(--primary); font-size: 22px; }
.genlab-root .call-box .call-label { font-size: 13px; color: #aaa; }
.genlab-root .call-box .call-num { font-size: 17px; font-weight: 700; color: #fff; }

/* CASE STUDY */
.genlab-root .case-section { padding: 100px 0; background: #f7f9fc; }
.genlab-root .case-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .case-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 28px; margin-bottom: 40px; }
.genlab-root .case-card { border-radius: 14px; overflow: hidden; position: relative; transition: all 0.4s; height: 420px; }
.genlab-root .case-card:hover { transform: translateY(-8px); box-shadow: 0 22px 44px rgba(0,0,0,0.2); }
.genlab-root .case-card img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s ease; }
.genlab-root .case-card:hover img { transform: scale(1.05); }
.genlab-root .case-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(5,10,25,0.85) 0%, rgba(5,10,25,0.2) 50%, transparent 100%); }
.genlab-root .case-body { position: absolute; bottom: 0; left: 0; right: 0; padding: 26px 24px; }
.genlab-root .case-cats { display: flex; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
.genlab-root .case-cat { font-size: 12px; font-weight: 700; color: #fff; display: flex; align-items: center; gap: 6px; }
.genlab-root .case-cat::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: var(--primary); display: inline-block; }
.genlab-root .case-card h4 { font-size: 20px; font-weight: 700; color: #fff; margin: 0; line-height: 1.3; }
.genlab-root .working-hours-bar { background: #fff; border-radius: 10px; padding: 17px 26px; display: flex; align-items: center; gap: 14px; box-shadow: 0 4px 16px rgba(0,0,0,0.06); transition: background 0.3s ease; }
.genlab-root .working-hours-bar:hover { background: rgba(19,224,185,0.08); }
.genlab-root .working-hours-bar i { color: var(--primary); font-size: 19px; animation: ring 2.4s ease-in-out infinite; }
.genlab-root .working-hours-bar p { margin: 0; font-size: 15px; font-weight: 600; }

/* KEY FEATURES */
.genlab-root .features-section { padding: 100px 0; background: linear-gradient(180deg, #034D63 0%, #013A59 100%); }
.genlab-root .features-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .features-header { text-align: center; margin-bottom: 70px; }
.genlab-root .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; }
.genlab-root .feature-item { display: flex; flex-direction: column; gap: 20px; transition: transform 0.3s ease; }
.genlab-root .feature-icon { width: 72px; height: 72px; border-radius: 50%; background: var(--gradient); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 28px; flex-shrink: 0; transition: all 0.35s ease; }
.genlab-root .feature-item:hover .feature-icon { transform: scale(1.12) rotate(-6deg); box-shadow: 0 10px 24px rgba(19,224,185,0.35); }
.genlab-root .feature-item h4 { color: #fff; font-size: 19px; font-weight: 700; margin-bottom: 8px; }
.genlab-root .feature-item p { color: var(--text-light); font-size: 15px; line-height: 1.7; margin: 0; }
.genlab-root .feature-item:hover { transform: translateY(-4px); }
.genlab-root .contact-box { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; overflow: hidden; position: relative; transition: box-shadow 0.4s ease, transform 0.4s ease; }
.genlab-root .contact-box-img { width: 100%; height: 260px; object-fit: cover; display: block; transition: transform 0.6s ease; }
.genlab-root .contact-box:hover { transform: translateY(-6px); box-shadow: 0 20px 44px rgba(0,0,0,0.3); }
.genlab-root .contact-box-body { padding: 32px; }
.genlab-root .contact-box-body .section-label { color: var(--primary); }
.genlab-root .contact-box-body .section-title { color: #fff; font-size: 30px; }
.genlab-root .contact-box-body p { color: var(--text-light); font-size: 15px; margin-bottom: 24px; }

/* CONTACT CTA SECTION */
.genlab-root .contact-cta-section { padding: 80px 0; background: linear-gradient(180deg, #034D63 0%, #013A59 100%); }
.genlab-root .contact-cta-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .contact-cta-card { background: #fff; border-radius: 20px; overflow: hidden; display: grid; grid-template-columns: 1fr 1fr; box-shadow: 0 10px 40px rgba(0,0,0,0.08); }
.genlab-root .contact-cta-img { width: 100%; height: 100%; min-height: 340px; object-fit: cover; display: block; }
.genlab-root .contact-cta-body { padding: 52px 48px; display: flex; flex-direction: column; justify-content: center; }
.genlab-root .contact-cta-body .section-label { display: inline-flex; align-items: center; gap: 8px; background: #f0faf7; border-radius: 20px; padding: 6px 14px; font-size: 14px; font-weight: 700; color: #0a0f1e; margin-bottom: 16px; letter-spacing: normal; text-transform: none; }
.genlab-root .contact-cta-body h2 { font-size: 36px; font-weight: 800; color: #0a0f1e; margin-bottom: 16px; line-height: 1.2; }
.genlab-root .contact-cta-body h2 span { color: var(--primary); font-style: italic; font-weight: 700; }
.genlab-root .contact-cta-body p { color: #666; font-size: 15px; line-height: 1.8; margin-bottom: 28px; }

/* PRICING */
.genlab-root .pricing-section { padding: 100px 0; background: #f7f9fc; }
.genlab-root .pricing-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .pricing-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; margin-bottom: 32px; }
.genlab-root .pricing-card { background: #fff; border-radius: 16px; padding: 38px 32px; border: 1px solid #e8f0fb; position: relative; transition: all 0.4s; }
.genlab-root .pricing-card:hover { transform: translateY(-10px); box-shadow: 0 24px 48px rgba(0,0,0,0.1); }
.genlab-root .pricing-card.popular { border: 2px solid var(--primary); }
.genlab-root .popular-badge {
  position: absolute; top: -14px; right: 24px;
  background: var(--gradient); color: #fff; font-size: 12px; font-weight: 800;
  padding: 7px 18px; border-radius: 20px; letter-spacing: 1.5px;
  animation: pulseBadge 2s ease-in-out infinite;
}
.genlab-root .pricing-plan-name { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
.genlab-root .pricing-plan-name i { color: var(--primary); font-size: 26px; }
.genlab-root .pricing-plan-name h3 { font-size: 20px; font-weight: 700; margin: 0; }
.genlab-root .pricing-plan-desc { font-size: 14px; color: #777; margin-bottom: 24px; }
.genlab-root .pricing-price { margin-bottom: 28px; }
.genlab-root .pricing-price .currency { font-size: 22px; color: var(--primary); font-weight: 700; vertical-align: super; }
.genlab-root .pricing-price .amount { font-size: 58px; font-weight: 800; color: #0a0f1e; line-height: 1; }
.genlab-root .pricing-price .period { font-size: 15px; color: #999; }
.genlab-root .pricing-features { list-style: none; padding: 0; margin-bottom: 28px; }
.genlab-root .pricing-features li { display: flex; align-items: center; gap: 12px; padding: 9px 0; font-size: 15px; color: #444; border-bottom: 1px solid #f0f0f0; transition: padding-left 0.3s ease; }
.genlab-root .pricing-features li:hover { padding-left: 6px; }
.genlab-root .pricing-features li i { color: var(--primary); font-size: 17px; }
.genlab-root .btn-plan { width: 100%; padding: 15px; border-radius: 8px; font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.3s; text-align: center; display: block; text-decoration: none; }
.genlab-root .btn-plan-outline { background: transparent; border: 2px solid var(--primary); color: var(--primary); }
.genlab-root .btn-plan-outline:hover { background: var(--primary); color: #fff; }
.genlab-root .btn-plan-filled { background: var(--gradient); border: none; color: #fff; }
.genlab-root .btn-plan:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(19,224,185,0.3); }
.genlab-root .pricing-perks { background: #fff; border-radius: 12px; padding: 20px 24px; display: flex; justify-content: center; gap: 40px; flex-wrap: wrap; }
.genlab-root .perk-item { display: flex; align-items: center; gap: 10px; font-size: 15px; color: #555; transition: color 0.3s ease; }
.genlab-root .perk-item:hover { color: var(--primary); }
.genlab-root .perk-item i { color: var(--primary); font-size: 19px; }

/* TESTIMONIALS */
.genlab-root .testimonials-section { padding: 100px 0; background: #fff; }
.genlab-root .testimonials-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .testimonials-top { text-align: center; margin-bottom: 60px; }
.genlab-root .testimonials-top .section-label { color: var(--primary); }
.genlab-root .testimonials-top .section-title { color: #0a0f1e; }
.genlab-root .testimonials-top p { color: #666; font-size: 16px; line-height: 1.8; max-width: 600px; margin: 0 auto; }
.genlab-root .testi-slider { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.genlab-root .testi-card { background: #f4f6fa; border: 1px solid #e8f0fb; border-radius: 16px; padding: 32px 28px; transition: all 0.4s ease; }
.genlab-root .testi-card:hover { background: #fff; border-color: rgba(19,224,185,0.3); transform: translateY(-6px); box-shadow: 0 20px 44px rgba(0,0,0,0.08); }
.genlab-root .testi-stars { color: #2563eb; font-size: 18px; margin-bottom: 18px; letter-spacing: 2px; }
.genlab-root .testi-card p { color: #555; font-size: 15px; line-height: 1.85; margin-bottom: 28px; }
.genlab-root .testi-author { display: flex; align-items: center; gap: 14px; border-top: 1px solid #e8f0fb; padding-top: 20px; }
.genlab-root .testi-author img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(19,224,185,0.4); }
.genlab-root .testi-author h4 { font-size: 15px; font-weight: 700; color: #0a0f1e; margin: 0; }
.genlab-root .testi-author span { font-size: 13px; color: #888; }

/* FAQ */
.genlab-root .faq-section { padding: 100px 0; background: #f7f9fc; }
.genlab-root .faq-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: start; }
.genlab-root .faq-img-wrap { position: relative; overflow: hidden; border-radius: 16px; }
.genlab-root .faq-img-wrap img { width: 100%; border-radius: 16px; display: block; transition: transform 0.6s ease; }
.genlab-root .faq-badge {
  position: absolute; top: 30px; right: -20px;
  background: #fff; border-radius: 16px; padding: 26px 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.12);
  max-width: 230px; z-index: 3; animation: floatY 4.5s ease-in-out infinite;
}
.genlab-root .faq-badge .faq-badge-icon { font-size: 44px; margin-bottom: 10px; display: block; }
.genlab-root .faq-badge h4 { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.genlab-root .faq-badge a { color: var(--primary); font-size: 22px; font-weight: 800; text-decoration: none; }
.genlab-root .accordion-item { background: #fff; border-radius: 12px; margin-bottom: 14px; border: 1px solid #e8f0fb; overflow: hidden; transition: border-color 0.3s ease, box-shadow 0.3s ease; }
.genlab-root .accordion-item:hover { border-color: rgba(19,224,185,0.4); box-shadow: 0 10px 24px rgba(0,0,0,0.06); }
.genlab-root .accordion-button-g { width: 100%; background: transparent; border: none; padding: 19px 22px; text-align: left; font-size: 16px; font-weight: 600; color: #0a0f1e; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
.genlab-root .accordion-button-g i { color: var(--primary); transition: transform 0.3s; flex-shrink: 0; }
.genlab-root .accordion-button-g.open i { transform: rotate(180deg); }
.genlab-root .accordion-body-g { padding: 0 22px 18px; font-size: 15px; color: #666; line-height: 1.8; display: none; animation: fadeInUp 0.4s ease; }
.genlab-root .accordion-body-g.show { display: block; }

/* APPOINTMENT */
.genlab-root .appointment-section { padding: 100px 0; background: linear-gradient(180deg, #034D63 0%, #013A59 100%); }
.genlab-root .appointment-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .appointment-box { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; }
.genlab-root .appointment-info { padding: 52px 48px; }
.genlab-root .appointment-info .section-label { color: var(--primary); }
.genlab-root .appointment-info .section-title { color: #fff; }
.genlab-root .appointment-info p { color: var(--text-light); font-size: 14px; margin-bottom: 28px; }
.genlab-root .hours-info { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.06); border-radius: 10px; padding: 14px 18px; margin-top: 20px; }
.genlab-root .hours-info i { color: var(--primary); font-size: 19px; }
.genlab-root .hours-info p { margin: 0; color: #ccc; font-size: 15px; }
.genlab-root .appointment-form-wrap { background: rgba(255,255,255,0.04); padding: 52px 48px; }
.genlab-root .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.genlab-root .form-group-g { margin-bottom: 16px; }
.genlab-root .form-control-g {
  width: 100%; padding: 14px 17px; background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; color: #fff;
  font-size: 15px; transition: all 0.3s;
}
.genlab-root .form-control-g:focus { box-shadow: 0 0 0 3px rgba(19,224,185,0.2); outline: none; border-color: var(--primary); }
.genlab-root .form-control-g::placeholder { color: rgba(255,255,255,0.4); }
.genlab-root .form-control-g option { background: #1a2035; color: #fff; }
.genlab-root .btn-submit {
  background: var(--gradient); color: #fff; border: none; padding: 16px 38px;
  border-radius: 8px; font-weight: 700; font-size: 16px; cursor: pointer; width: 100%; margin-top: 8px;
  transition: all 0.3s; position: relative; overflow: hidden;
}
.genlab-root .btn-submit::before {
  content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent); transform: skewX(-20deg);
}
.genlab-root .btn-submit:hover::before { animation: shine 0.9s ease; }
.genlab-root .btn-submit:hover { opacity: 0.92; transform: translateY(-3px); box-shadow: 0 12px 28px rgba(19,224,185,0.35); }

/* BLOG */
.genlab-root .blog-section { padding: 100px 0; background: #f7f9fc; }
.genlab-root .blog-inner { max-width: 1280px; margin: 0 auto; padding: 0 30px; }
.genlab-root .blog-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 28px; }
.genlab-root .blog-card { background: #fff; border-radius: 14px; overflow: hidden; border: 1px solid #e8f0fb; transition: all 0.4s; }
.genlab-root .blog-card:hover { transform: translateY(-8px); box-shadow: 0 22px 44px rgba(0,0,0,0.12); }
.genlab-root .blog-card img { width: 100%; height: 240px; object-fit: cover; display: block; transition: transform 0.6s ease; }
.genlab-root .blog-body { padding: 26px; }
.genlab-root .blog-card h3 { font-size: 18px; font-weight: 700; color: #0a0f1e; margin-bottom: 16px; line-height: 1.4; }
.genlab-root .blog-card .read-more-link { margin-top: 4px; }

/* FOOTER */
.genlab-root .site-footer {
  position: relative;
  background:
    radial-gradient(ellipse 900px 500px at 18% 0%, rgba(19,224,185,0.16) 0%, rgba(19,224,185,0) 60%),
    linear-gradient(160deg, #0c2b38 0%, #0a3645 35%, #082233 70%, #071c2b 100%);
  padding: 70px 0 0;
  overflow: hidden;
  border-top: none;
}
.genlab-root .site-footer::before {
  content: '';
  position: absolute; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='121' viewBox='0 0 140 121'%3E%3Cpolygon points='35,0 105,0 140,60.5 105,121 35,121 0,60.5' fill='none' stroke='rgba(255,255,255,0.06)' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 140px 121px;
  pointer-events: none;
  z-index: 0;
}
.genlab-root .footer-inner { position: relative; z-index: 1; max-width: 1280px; margin: 0 auto; padding: 0 30px; display: grid; grid-template-columns: 1.5fr 1fr 1.2fr 1.5fr; gap: 48px; margin-bottom: 48px; }
.genlab-root .footer-desc { color: var(--text-light); font-size: 15px; line-height: 1.8; margin-bottom: 22px; }
.genlab-root .social-links { display: flex; gap: 12px; }
.genlab-root .social-link { width: 40px; height: 40px; border-radius: 8px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; color: #ccc; font-size: 17px; text-decoration: none; transition: all 0.3s; }
.genlab-root .social-link:hover { background: var(--primary); border-color: var(--primary); color: #fff; transform: translateY(-4px) rotate(8deg); box-shadow: 0 8px 18px rgba(19,224,185,0.35); }
.genlab-root .footer-heading { color: #fff; font-size: 17px; font-weight: 700; margin-bottom: 22px; }
.genlab-root .footer-links ul { list-style: none; padding: 0; }
.genlab-root .footer-links ul li { margin-bottom: 12px; }
.genlab-root .footer-links ul li a { color: var(--text-light); text-decoration: none; font-size: 15px; transition: all 0.3s; }
.genlab-root .footer-links ul li a:hover { color: var(--primary); padding-left: 6px; }
.genlab-root .hours-list { list-style: none; padding: 0; }
.genlab-root .hours-list li { color: var(--text-light); font-size: 15px; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.07); }
.genlab-root .footer-contact-item { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
.genlab-root .footer-contact-item i { color: var(--primary); font-size: 19px; margin-top: 2px; flex-shrink: 0; }
.genlab-root .footer-contact-item a, .genlab-root .footer-contact-item p { color: var(--text-light); font-size: 15px; text-decoration: none; margin: 0; transition: color 0.3s; }
.genlab-root .footer-contact-item a:hover { color: var(--primary); }
.genlab-root .footer-bottom { position: relative; z-index: 1; border-top: 1px solid rgba(255,255,255,0.10); padding: 22px 30px; max-width: 1280px; margin: 0 auto; text-align: center; }
.genlab-root .footer-bottom p { color: rgba(255,255,255,0.55); font-size: 15px; }
.genlab-root .footer-bottom a { color: var(--primary); }
.genlab-root .footer-logo-img:hover { transform: scale(1.06) rotate(-1deg); }
.genlab-root .branches-map { position: relative; width: 100%; max-width: 260px; margin-top: 6px; }
.genlab-root .branches-map svg { width: 100%; display: block; }
.genlab-root .branches-map .pin-glow { filter: drop-shadow(0 0 6px rgba(19,224,185,0.7)); }

/* RESPONSIVE */
@media(max-width: 1024px) {
  .genlab-root .about-inner, .genlab-root .what-inner, .genlab-root .why-inner,
  .genlab-root .faq-inner, .genlab-root .appointment-box { grid-template-columns: 1fr; }
  .genlab-root .services-grid, .genlab-root .case-grid, .genlab-root .pricing-grid, .genlab-root .blog-grid { grid-template-columns: 1fr 1fr; }
  .genlab-root .footer-inner { grid-template-columns: 1fr 1fr; }
  .genlab-root .testimonials-top { text-align: center; }
  .genlab-root .testi-slider { grid-template-columns: 1fr 1fr; }
  .genlab-root .features-grid { grid-template-columns: 1fr; }
  .genlab-root .contact-cta-card { grid-template-columns: 1fr; }
  .genlab-root .contact-cta-img { height: 300px; }
  .genlab-root .about-badge { left: 10px; }
  .genlab-root .why-bento { grid-template-columns: 1fr; }
}
@media(max-width: 768px) {
  .genlab-root .services-grid, .genlab-root .case-grid, .genlab-root .pricing-grid, .genlab-root .blog-grid { grid-template-columns: 1fr; }
  .genlab-root .main-nav, .genlab-root .btn-book { display: none; }
  .genlab-root .form-row { grid-template-columns: 1fr; }
  .genlab-root .hero-title { font-size: 38px; }
  .genlab-root .footer-inner { grid-template-columns: 1fr; }
  .genlab-root .counters-grid { grid-template-columns: 1fr; }
  .genlab-root .pricing-perks { gap: 20px; }
  .genlab-root .testi-slider { grid-template-columns: 1fr; }
  .genlab-root .features-grid { grid-template-columns: 1fr; }
}

/* Animations & Effects */
@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
@keyframes fadeInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
@keyframes zoomIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
@keyframes floatY { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes pulseRing { 0% { opacity: 0.7; transform: scale(1); } 100% { opacity: 0; transform: scale(1.5); } }
@keyframes pulseBadge { 0%, 100% { box-shadow: 0 0 0 0 rgba(19,224,185,0.5); } 50% { box-shadow: 0 0 0 8px rgba(19,224,185,0); } }
@keyframes shine { 100% { left: 125%; } }
@keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
@keyframes ring { 0%, 100% { transform: rotate(0); } 10%, 30% { transform: rotate(-12deg); } 20%, 40% { transform: rotate(12deg); } 50% { transform: rotate(0); } }
.genlab-root .anim { opacity: 0; }
.genlab-root .anim.visible { animation: fadeInUp 0.7s ease forwards; }
.genlab-root .anim.zoom.visible { animation: zoomIn 0.7s ease forwards; }
.genlab-root .anim.left.visible { animation: fadeInLeft 0.7s ease forwards; }
.genlab-root .anim.right.visible { animation: fadeInRight 0.7s ease forwards; }
.genlab-root a, .genlab-root button { -webkit-tap-highlight-color: transparent; }

/* SHINY GLASS HOVER */
.genlab-root .about-img-wrap::after,
.genlab-root .what-img-wrap::after,
.genlab-root .faq-img-wrap::after,
.genlab-root .contact-box::after {
  content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent);
  transform: skewX(-20deg); pointer-events: none; z-index: 2;
}
.genlab-root .about-img-wrap:hover::after,
.genlab-root .what-img-wrap:hover::after,
.genlab-root .faq-img-wrap:hover::after,
.genlab-root .contact-box:hover::after { animation: shine 1.1s ease; }
`;
