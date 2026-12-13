import "./HeroImgStyles.css";
import React from "react";
import { Link } from "react-router-dom";
import { ReactTyped, Typed } from "react-typed";
import { GoArrowUpRight } from "react-icons/go";
import { HiDownload } from "react-icons/hi";
import resume from "../assets/cv_sarvesh.pdf";

const HeroImg = () => {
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

  return (
    <div className="hero home-mockup" id="1">
      <div className="absolute inset-0 ember-glow pointer-events-none"></div>
      <div className="absolute inset-0 grid-bg pointer-events-none"></div>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
      <div className="gradient-box"></div>
      <div className="main-content">
        <div className="content">
          {/* <div className="round-box">
            <div className="circle-bg">
              <span>Welcome</span>
            </div>
          </div> */}
          <div class="title-bar">
            <div class="bottom-title">
              <span class="bg-border-left"></span>Full-Stack Developer + React
              Developer<span class="bg-border-right"></span>
            </div>
          </div>
          <h1 className="main-heading">
            Hi, I’m Sarvesh Pandey
            <br />
            <span className="font-itailic">frontend developer</span>
          </h1>
          {/* <div className="type_txt">
            <ReactTyped
              strings={["UI/UX Designer", "Web Designer", "Frontend Developer"]}
              typeSpeed={40}
              backSpeed={50}
              loop={true}
            />
          </div> */}
          <p className="title_txt">
            I have 3 years of experience building modern, responsive, and
            user-friendly web experiences using React.js and modern frontend
            technologies.
          </p>
          <div className="button_group">
            <Link to="/" onClick={handleDownload} className="defaultBtn">
              <span>Download CV</span>
              <HiDownload className="arrow" />
            </Link>
            <Link to="/" className="defaultBtn demoBtn">
              <span>Contact Us</span>
              <GoArrowUpRight className="arrow" />
            </Link>
          </div>
          <div class="bottom-title-section">
            <span class="flex_box">
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="currentColor">
                <path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L9 11.2 13.6 6.6 15 8l-6 6z"></path>
              </svg>
              React Js + Node Js
            </span>
            <span class="flex_box">
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="currentColor">
                <path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L9 11.2 13.6 6.6 15 8l-6 6z"></path>
              </svg>
              Skills + slash commands
            </span>
            <span class="flex_box">
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="currentColor">
                <path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L9 11.2 13.6 6.6 15 8l-6 6z"></path>
              </svg>
              Swappable frontend
            </span>
            <span class="flex_box">
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="currentColor">
                <path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L9 11.2 13.6 6.6 15 8l-6 6z"></path>
              </svg>
              0 leaked API keys
            </span>
            <span class="flex_box">
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5" fill="currentColor">
                <path d="M10 0a10 10 0 100 20 10 10 0 000-20zm-1 14l-4-4 1.4-1.4L9 11.2 13.6 6.6 15 8l-6 6z"></path>
              </svg>
              100% JavaScript
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImg;
