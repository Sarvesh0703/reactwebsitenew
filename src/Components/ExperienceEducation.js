import React from "react";
import "./ExperienceEducationStyles.css";

const journeyData = [
  {
    category: "EXPERIENCE",
    title: "UI/UX Designer & Web Designer",
    organization: "Mawai Infotech Pvt. Ltd.",
    duration: "Apr 2024 – June 2026",
    description:
      "Worked on website design, UI/UX development and responsive web layouts, creating visually appealing and user-friendly digital experiences.",
    skills: ["UI/UX Design", "Web Design", "HTML", "CSS", "Frontend"],
  },
  {
    category: "EXPERIENCE",
    title: "UI/UX Designer & Web Designer",
    organization: "Sagar Infotech Pvt. Ltd.",
    duration: "Dec 2022 – Jan 2024",
    description:
      "Worked on UI/UX design and web designing, focusing on creative layouts, website interfaces and improving overall user experience.",
    skills: ["UI/UX Design", "Web Design", "HTML", "CSS"],
  },
  {
    category: "EDUCATION",
    title: "Diploma in Computer Science",
    organization: "Add your institute name",
    duration: "July 2019 – June 2022",
    description:
      "Built an academic foundation in computer science, programming fundamentals, computer technologies and web development.",
    skills: ["Computer Science", "Programming", "Web Technologies"],
  },
];

const ExperienceEducation = () => {
  return (
    <section className="ee-section border-t" id="6">
      <div className="ee-container">
        <div className="ee-heading">
          <div className="top-heading">
            <div className="common-heading">
              <span className="heading-bg"></span> My Journey
            </div>
            <h2>
              Experience, Education <br /> &
              <span className="font-itailic"> Growth</span>
            </h2>
          </div>
          <p>
            My professional journey, academic background, and hands-on
            experiences have played an important role in shaping my skills and
            perspective.
          </p>
        </div>

        <div className="ee-timeline">
          {journeyData.map((item, index) => (
            <div className="ee-item" key={`${item.category}-${index}`}>
              <div className="ee-card">
                <div class="rounded-box"></div>
                <div className="ee-card-top">
                  <span
                    className={`ee-category ${
                      item.category === "EDUCATION"
                        ? "ee-education"
                        : "ee-experience"
                    }`}
                  >
                    {item.category === "EDUCATION"
                      ? `${String(index + 1).padStart(2, "0")} Education`
                      : `${String(index + 1).padStart(2, "0")} Professional Experience`}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <h4>{item.organization}</h4>

                <div className="ee-duration">
                  <span className="ee-duration-dot"></span>
                  {item.duration}
                </div>

                <p className="ee-description">{item.description}</p>

                <div className="ee-skills">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="ee-step">
                <div className="ee-marker">
                  <span></span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="ee-footer">
          <span className="ee-footer-line"></span>
          <p>Always learning. Always building.</p>
          <span className="ee-footer-line"></span>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
