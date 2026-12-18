import React, { useEffect, useState } from "react";
import { RiMenu3Line } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
// import { GoArrowDownRight } from "react-icons/go";
import { HiDownload } from "react-icons/hi";
import resume from "../assets/cv_sarvesh.pdf";
import "./NavbarStyle.css";
// import logo from "../assets/logo.png";

const Header = () => {
  const [activeSection, setActiveSection] = useState("");
  const [click, setClick] = useState(false);
  const [color, setColor] = useState(false);

  const handleDownload = () => {
    fetch(resume)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      });
  };

  const handleClick = () => setClick(!click);

  const sectionIds = ["1", "2", "3", "4", "5", "6", "7"];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const offsetTop = section.offsetTop;
          const offsetHeight = section.offsetHeight;

          // Set active nav link
          if (
            scrollY >= offsetTop - 120 &&
            scrollY < offsetTop + offsetHeight - 120
          ) {
            setActiveSection(id);
          }

          // Animate section on scroll
          const sectionTop = section.getBoundingClientRect().top;
          if (sectionTop < window.innerHeight - 100) {
            section.classList.add("animate");
          }
        }
      });

      setColor(scrollY >= 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = click ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [click]);

  return (
    <div
      className={
        color ? "header header-bg" : "header bg-background/70 border-b"
      }
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-sm-2 col-lg-2">
            <a href="" className="logo">
              {/* <img src={logo} alt="Logo" width="150" /> */}
              <div class="logo-section">
                <h1 class="zyimsYvC">
                  <strong class="logo-icon">✦</strong>
                </h1>
                <h1 class="text-name">
                  <strong>Sarvesh</strong>
                </h1>
              </div>
            </a>
          </div>
          <div className="col-sm-8 col-lg-8">
            <ul className={click ? "nav-menu active" : "nav-menu"}>
              <li>
                <a
                  href="#1"
                  className={activeSection === "1" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#2"
                  className={activeSection === "2" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#3"
                  className={activeSection === "3" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#4"
                  className={activeSection === "4" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Technologies
                </a>
              </li>
              <li>
                <a
                  href="#5"
                  className={activeSection === "5" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Featured Work
                </a>
              </li>
              <li>
                <a
                  href="#6"
                  className={activeSection === "6" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#7"
                  className={activeSection === "7" ? "active" : ""}
                  onClick={() => setClick(false)}
                >
                  Contact Us
                </a>
              </li>
            </ul>
            <div className="hamburger" onClick={handleClick}>
              {click ? (
                <IoCloseSharp size={21} style={{ color: "#e8e7de1f" }} />
              ) : (
                <RiMenu3Line size={24} style={{ color: "#e8e7de1f" }} />
              )}
            </div>

            {click && (
              <div
                className="menu-overlay"
                onClick={() => setClick(false)}
              ></div>
            )}
          </div>
          <div className="col-sm-2 col-lg-2" style={{ textAlign: "right" }}>
            <Link to="/" onClick={handleDownload} className="commonBtn">
              <span>Download CV</span>
              <HiDownload className="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
