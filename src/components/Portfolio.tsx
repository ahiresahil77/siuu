import React, { useState } from "react";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "🌐 HTML Website",
      description:
        "A responsive website created using pure HTML & CSS. It demonstrates layout design, styling, and basic web structure.",
      type: "Course",
      domain: "Web Development",
      technologies: "HTML, CSS",
      button: (
        <a
          href="https://ahiresahil77.github.io/html-website5/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "8px 16px",
            background: "#00d8ff",
            color: "white",
            borderRadius: "6px",
            marginTop: "10px",
            textDecoration: "none",
          }}
        >
          🔗 View Project
        </a>
      ),
    },
    {
      title: "🎮 Python Game",
      description:
        "A fun and interactive game built with Python using the Pygame library. It includes player controls, scoring, and challenges.",
      type: "Personal",
      domain: "Game Development",
      technologies: "Python, Pygame",
      button: (
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "8px 16px",
            background: "#00d8ff",
            color: "white",
            borderRadius: "6px",
            marginTop: "10px",
            textDecoration: "none",
          }}
        >
          🔗 View Project
        </a>
      ),
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.domain === filter || p.type === filter);

  return (
    <div className="portfolio-section">
      <h2>My Projects</h2>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("Web Development")}>Web Dev</button>
        <button onClick={() => setFilter("Game Development")}>Games</button>
        <button onClick={() => setFilter("Course")}>Course</button>
        <button onClick={() => setFilter("Personal")}>Personal</button>
      </div>

      {/* Project Cards */}
      <div className="projects-list">
        {filteredProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p>
              <b>Type:</b> {project.type} | <b>Domain:</b> {project.domain}
            </p>
            <p>
              <b>Tech:</b> {project.technologies}
            </p>
            {project.button}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;