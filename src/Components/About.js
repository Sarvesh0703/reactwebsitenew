
import React from "react";
import "./About.css";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React JS",
  "Bootstrap",
  "Tailwind CSS",
  "Photoshop",
  "Git & GitHub",
  "Canva",
];

function About() {
  return (
    <section className="about-page" id="about">
      <div className="about-container">

        {/* Heading */}
        <div className="about-heading">
          <span className="about-tag">GET TO KNOW ME</span>
          <h1>
            About <span>Me.</span>
          </h1>
          <p>
            A little introduction about who I am
            and what I love to create.
          </p>
        </div>

        {/* Main Content */}
        <div className="about-main">

          {/* Left Content */}
          <div className="about-content">
            <span className="about-small-title">
              WHO I AM
            </span>

            <h2>
              I'm Sarvesh Pandey,
              <br />
              <span>UI Developer &</span>
              <br />
              Frontend Developer.
            </h2>

            <p>
              I am a passionate UI Developer and
              Frontend Developer with around 3 years
              of professional experience in creating
              modern, responsive and user-friendly
              web interfaces.
            </p>

            <p>
              I enjoy transforming creative ideas
              into clean and functional web
              experiences. I focus on writing
              structured code, building responsive
              layouts and creating visually appealing
              designs.
            </p>

            <p>
              I am continuously learning new
              technologies and improving my
              frontend development skills to build
              better digital experiences.
            </p>

            <a href="#contact" className="about-btn">
              Let's Connect
              <span>↗</span>
            </a>
          </div>

          {/* Right Profile Card */}
          <div className="about-visual">
            <div className="about-glow"></div>

            <div className="about-profile-card">
              <div className="profile-top">
                <span className="profile-dot"></span>
                <span>PROFILE OVERVIEW</span>
              </div>

              <div className="profile-avatar">
                SP
              </div>

              <h3>Sarvesh Pandey</h3>
              <p>UI Developer & Frontend Developer</p>

              <div className="profile-line"></div>

              <div className="profile-info">
                <div>
                  <span>LOCATION</span>
                  <strong>India</strong>
                </div>

                <div>
                  <span>EDUCATION</span>
                  <strong>Diploma in CS</strong>
                </div>

                <div>
                  <span>FOCUS</span>
                  <strong>Frontend Development</strong>
                </div>

                <div>
                  <span>EXPERIENCE</span>
                  <strong>~3 Years</strong>
                </div>
              </div>

              <div className="profile-footer">
                <span>AVAILABLE FOR OPPORTUNITIES</span>
                <span className="available-dot"></span>
              </div>
            </div>

            <div className="floating-code">
              <span>&lt;/&gt;</span>
              <small>CREATIVE CODING</small>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="about-highlights">
          <div className="highlight-card">
            <span className="highlight-icon">✦</span>
            <h3>3+</h3>
            <p>Years Experience</p>
          </div>

          <div className="highlight-card">
            <span className="highlight-icon">⌘</span>
            <h3>10+</h3>
            <p>Technical Skills</p>
          </div>

          <div className="highlight-card">
            <span className="highlight-icon">◈</span>
            <h3>UI</h3>
            <p>Design Focus</p>
          </div>

          <div className="highlight-card">
            <span className="highlight-icon">↗</span>
            <h3>100%</h3>
            <p>Learning Mindset</p>
          </div>
        </div>

        {/* Skills */}
        <div className="about-skills">
          <div className="skills-heading">
            <div>
              <span className="about-small-title">
                MY EXPERTISE
              </span>
              <h2>Skills & <span>Technologies</span></h2>
            </div>
            <p>
              Technologies and tools I use
              to create digital experiences.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>0{index + 1}</span>
                <h3>{skill}</h3>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
