import React from "react";
import "./Skills.css";

function Skills() {
 const skills = [
  "C++",
  "DSA",
  "OOPs",
  "HTML",
  "CSS",
  "JavaScript",
  "Tailwind CSS",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "SQL",
  "Git",
  "GitHub",
  "Postman",
];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;