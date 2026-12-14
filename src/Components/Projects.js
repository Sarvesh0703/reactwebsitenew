import React, { useState, useEffect } from "react";
import "./ProjectsStyle.css";
import project_img_1 from "../assets/pro-3.png";
import project_img_2 from "../assets/port-2.jpg";
import project_img_3 from "../assets/pro-2.png";
import project_img_4 from "../assets/pro-4.png";
import project_img_5 from "../assets/pro-1.png";
import { Link } from "react-router-dom";
import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";

const slideData = [
  {
    title: "Write a fancy title about your project here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    image: project_img_1,
    link: "#",
  },
  {
    title: "Write a fancy title about your project here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    image: project_img_2,
    link: "#",
  },
  {
    title: "Write a fancy title about your project here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    image: project_img_3,
    link: "#",
  },
  {
    title: "Write a fancy title about your project here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    image: project_img_4,
    link: "#",
  },
  {
    title: "Write a fancy title about your project here",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.",
    image: project_img_5,
    link: "#",
  },
];

const Projects = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slideData.length - 1 : prev - 1));
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="projects border-t" id="3">
      <div className="section-wrapper g-design">
        <div className="container">
          <div className="top-heading">
            <div className="common-heading">
              <span className="heading-bg"></span> Featured Projects |
              Interactive Portfolio
            </div>
            <h2>
              Dive into a curated selection of our recent work that and modern
              <span className="font-itailic"> technology</span>.
            </h2>
          </div>
          <div className="slide-wrapper">
            {slideData.map((slide, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? "active" : ""}`}
              >
                <div className="slide-content">
                  <div className="slide-text">
                    <h2>{slide.title}</h2>
                    <div className="projects-tag-container">
                      <div className="project-tag bg-emerald">
                        Brand identity
                      </div>
                      <div className="project-tag bg-yellow">UI/UX</div>
                      <div className="project-tag bg-rose">Graphic design</div>
                      <div className="project-tag bg-sky">Web development</div>
                    </div>
                    <p>{slide.description}</p>
                    <Link to={slide.link} className="commonBtn viewBtn">
                      <span>View Project</span>{" "}
                      <GoArrowRight className="arrow" />
                    </Link>
                  </div>
                  <div className="slide-image">
                    <img src={slide.image} alt={slide.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slide-controls">
            <button type="button" onClick={prevSlide}>
              <GoArrowLeft className="arrow" />Prev
            </button>
            <button type="button" onClick={nextSlide}>
              Next<GoArrowRight className="arrow arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
