import React from "react";
import Navbar from "../Components/Navbar";
import HeroImg from "../Components/HeroImg";
import Footer from "../Components/Footer";
import Services from "../Components/Services";
import Projects from "../Components/Projects";
// import ContactContent from "../Components/ContactContent";
import Technology from "../Components/Technology";
import FeaturedWork from "../Components/FeaturedWork";
import TechMarquee from "../Components/TechMarquee";
import ExperienceEducation from "../Components/ExperienceEducation";
// import About from "../Components/About";
// import Experience from "../Components/Experience";
// import Education from "../Components/Education";
// import Portfolio from "../Components/Portfolio";

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroImg />
      <TechMarquee />
      {/* <About /> */}
      <Services />
      <Projects />
      <Technology />
      <ExperienceEducation />
      <FeaturedWork />
      {/* <ContactContent /> */}
      <Footer />
      {/* <Education />
      <Portfolio />
      <Experience /> */}
    </div>
  );
};

export default Home;
