import React from "react";
import "./Project.css";

function Projects() {
  const projectData = [
    {
  title: "JobVista",
  desc: "Full Stack MERN Job Portal with Job Seeker, Recruiter and Admin Dashboards, Authentication, Job Posting, Applications and Saved Jobs.",
  tech: "MongoDB, Express.js, React.js, Node.js",
  github: "https://github.com/adarsh-kumar-tiwari/JobVista",
  demo: "Coming Soon",
},
    {
      title: "Weather-Dashboard",
      desc: "Real-time weather application with location-based forecasts.",
      tech: "HTML, CSS, JavaScript + Visual Crossing Weather API",
      github: "https://github.com/adarsh-kumar-tiwari/Weather-Dashboard",
      demo: "Coming Soon",
    },
    {
      title: "Todo App",
      desc: "Task management application with CRUD operations.",
      tech: "React + Local Storage",
      github: "https://github.com/adarsh-kumar-tiwari/TodoList-App-",
      demo: "Coming Soon",
    },
    {
      title: "Simple-Calculator",
      desc: "A basic calculator application with essential operations.",
      tech: "HTML, CSS, JavaScript",
      github: "https://github.com/adarsh-kumar-tiwari/Simple-Calculator",
      demo: "Coming Soon",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h1>My Projects</h1>

      <div className="project-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>

            <p className="tech">{project.tech}</p>

            <p>{project.desc}</p>

            <div className="project-buttons">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Coming Soon
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;