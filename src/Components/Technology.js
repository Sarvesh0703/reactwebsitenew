import React from "react";
import "./TechnologyStyle.css";
import tech_image_1 from "../assets/html.png";
import tech_image_2 from "../assets/css3.png";
import tech_image_3 from "../assets/javascript.webp";
import tech_image_4 from "../assets/photoshop.png";
import tech_image_5 from "../assets/react-js.png";
import tech_image_6 from "../assets/nodejs.svg";
import tech_image_7 from "../assets/Postgresql.png";
import tech_image_8 from "../assets/figma.webp";
import tech_image_9 from "../assets/canva.png";

const Technology = () => {
  return (
    <section className="technology" id="4">
      <div className="absolute inset-0 ember-glow pointer-events-none"></div>
      <div className="absolute inset-0 grid-bg pointer-events-none"></div>
      <div className="section-wrapper g-design">
        <div className="container">
          <div className="top-heading">
            <div className="common-heading">
              <span className="heading-bg"></span> Technologies
            </div>
            <h2>
              Technologies I work with modern tools for modern
              <span className="font-itailic"> solutions</span>.
            </h2>
          </div>
          <div className="row marginTop">
            <div className="col-lg-12">
              <div className="technology-img">
                <div className="image-box">
                  <img
                    src={tech_image_1}
                    style={{ width: "70px", height: "70px", padding: "16px" }}
                    alt=""
                    className="html-box"
                  />
                  <span class="text-sm-tech">HTML5</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_2} alt="" />
                  <span class="text-sm-tech">CSS3</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_3} alt="" />
                  <span class="text-sm-tech">JavaScript</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_4} alt="" />
                  <span class="text-sm-tech">Photoshop</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_8} alt="" />
                  <span class="text-sm-tech">Figma</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_9} alt="" />
                  <span class="text-sm-tech">Canva</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_5} alt="" />
                  <span class="text-sm-tech">React js</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_6} alt="" />
                  <span class="text-sm-tech">Node js</span>
                </div>
                <div className="image-box">
                  <img src={tech_image_7} alt="" />
                  <span class="text-sm-tech">PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
