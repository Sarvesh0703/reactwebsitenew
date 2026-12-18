import React from "react";
import "./Services.css";
import { FaCode } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { LuLayers } from "react-icons/lu";
import { MdOutlineDesktopWindows } from "react-icons/md";

const Services = () => {
  return (
    <section className="services" id="2">
      <div className="section-wrapper g-design">
        <div className="">
          <div className="top-heading">
            <div className="common-heading">
              <span className="heading-bg"></span> Our Services
            </div>
            <h2>
              At the core of our offerings lies a commitment to delivering
              smart,
              <br /> scalable, and future-ready
              <span className="font-itailic"> solutions</span>.
            </h2>
          </div>
          <div className="row">
            <div className="services-list">
              <div className="services-card">
                {/* <div class="gradient-line"></div> */}
                <Link className="icon_box">
                  <FaCode size={35} className="serv-icons" />
                </Link>
                <h3>UI/UX Design</h3>
                <p>
                  UI/UX design is the art of visually communicating ideas and
                  messages through a combination of typography, imagery, color,
                  and layout.
                </p>
              </div>
              <div className="services-card">
                <Link className="icon_box">
                  <MdOutlineDesktopWindows size={35} className="serv-icons" />
                </Link>
                <h3>Frontend Development</h3>
                <p>
                  I create responsive, user-friendly interfaces with clean code
                  and seamless performance across all devices.
                </p>
              </div>
              <div className="services-card">
                <Link className="icon_box">
                  <LuLayers size={35} className="serv-icons" />
                </Link>
                <h3>Responsive Web Design</h3>
                <p>
                  I create responsive, accessible layouts that deliver a smooth,
                  consistent, and engaging user experience across all devices
                  and screen sizes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
