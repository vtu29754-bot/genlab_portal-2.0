import Hero from "../components/Hero/Hero";
import AboutSection from "../components/AboutSection/AboutSection";
import OurApproach from "../components/OurApproach/OurApproach";
import Solutions from "../components/Solutions/Solutions";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Research from "../components/Research/Research";
import Team from "../components/Team/Team";
import Technology from "../components/Technology/Technology";
import Testimonial from "../components/Testimonial/Testimonial";
import FAQ from "../components/FAQ/FAQ";
import Footer from "../components/Footer/Footer";


function About() {
  return (
    <>
      <Hero />
      <AboutSection />
      <OurApproach />
      <Solutions/>
      <WhyChooseUs/>
      <Research/>
      <Team/>
      <Technology/>
      <Testimonial/>
      <FAQ/>
      <Footer/>
    </>
  );
}

export default About;