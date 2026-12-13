import React from "react";
import "./Services.css";
import { FaCode } from "react-icons/fa6";
import { FaCropSimple } from "react-icons/fa6";
import { FaAppStore } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { GoArrowUpRight } from "react-icons/go";

const Services = () => {
  return (
    <section className="services" id="2">
      <div className="section-wrapper g-design">
        <div className="">
          <div className="top-heading">
            <div className="common-heading"><span className="heading-bg"></span> Our Services</div>
            <h2>At the core of our offerings lies a commitment to delivering smart,<br /> scalable, and future-ready
             <span className="font-itailic"> solutions</span>.</h2>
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
                  <FaCropSimple size={35} className="serv-icons" />
                </Link>
                <h3>Web Design</h3>
                <p>
                  A clean, responsive layout ensures accessibility across
                  devices, while strategic use of typography and color enhances
                  user engagement.
                </p>
              </div>
                <div className="services-card">
                <Link className="icon_box">
                  <FaAppStore size={35} className="serv-icons" />
                </Link>
                <h3>App Design</h3>
                <p>
                  Responsive layouts and accessible features make the app usable
                  across various devices and demographics. Building Apps for All Devices and Users.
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
