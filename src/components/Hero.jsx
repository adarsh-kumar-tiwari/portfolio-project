import React from "react";
import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";
import "./Hero.css";

import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Hero() {
  return (

    <div className="hero" id="home">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <h1>
          Hi, I'm <br />
          <span>Adarsh Kumar Tiwari</span>
        </h1>

        <h2>
          <TypeAnimation
            sequence={[
              "MERN Stack Developer",
              2000,
              "Frontend Developer",
              2000,
              "Backend Developer",
              2000,
              "C++ & DSA Enthusiast",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        <p className="hero-desc">
          Passionate MERN Stack Developer skilled in building modern,
          responsive, and scalable web applications.
        </p>

        {/* SOCIAL ICONS */}
        <div className="social-icons">

          <a href="https://github.com/adarsh-kumar-tiwari" target="_blank">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/in/adarsh-kumar-tiwari" target="_blank">
            <FaLinkedin />
          </a>

          <a href="https://leetcode.com/u/Adarsh_999/" target="_blank">
            <SiLeetcode />
          </a>

        </div>

        <a href="/Adarsh-Resume.pdf" download>
          <button className="cv-btn">Download CV</button>
        </a>

      </div>

      {/* RIGHT SIDE */}
      <div className="hero-right">
        <img src={profile} alt="Adarsh Kumar Tiwari" />
      </div>

    </div>
  );
}

export default Hero;