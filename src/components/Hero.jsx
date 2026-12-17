import React from "react";
import profile from "../assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";
import "./Hero.css";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Hero() {
  return (
    <div className="hero" id="home">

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
              "React.js Developer",
              2000,
              "Frontend Developer",
              2000,
              "C++ & DSA Enthusiast",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        <p className="hero-desc">
          Passionate Software Developer with skills in C++,
          Data Structures and Algorithms, and MERN Stack.
          I enjoy building responsive web applications
          and solving real-world problems through code.
        </p>

        <div className="social-icons">

          <a
            href="https://github.com/adarsh-kumar-tiwari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/adarsh-kumar-tiwari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://leetcode.com/u/Adarsh_999/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
          >
            <SiLeetcode />
          </a>

        </div>

        <a href="/certificates/Adarsh-Resume.pdf" download>
          <button className="cv-btn">
            Download Resume
          </button>
        </a>

      </div>

      <div className="hero-right">
        <img
          src={profile}
          alt="Adarsh Kumar Tiwari"
        />
      </div>

    </div>
  );
}

export default Hero;
