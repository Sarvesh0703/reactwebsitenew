
import React from "react";
import "./TechMarquee.css";

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React JS",
  "Bootstrap",
  "Tailwind CSS",
  "Photoshop",
  "Git & GitHub",
  "Canva",
  "ChatGPT",
  "Gemini",
  "Cursor AI",
];

function TechMarquee() {
  return (
    <section className="tech-marquee">
      <div className="tech-marquee-container">

        <div className="tech-marquee-heading">
          TECHNOLOGIES & TOOLS I WORK WITH
        </div>

        <div className="marquee-wrapper">
          <div className="marquee-track">

            {/* First Group */}
            <div className="marquee-group">
              {technologies.map((tech, index) => (
                <div className="marquee-item" key={index}>
                  <span>{tech}</span>
                  <span className="marquee-dot">•</span>
                </div>
              ))}
            </div>

            {/* Duplicate Group for Infinite Loop */}
            <div className="marquee-group" aria-hidden="true">
              {technologies.map((tech, index) => (
                <div className="marquee-item" key={index}>
                  <span>{tech}</span>
                  <span className="marquee-dot">•</span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default TechMarquee;
