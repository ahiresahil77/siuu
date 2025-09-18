import React from "react";

const Projects = () => {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-list">
        <div className="project-card">
          <h3>🌐 HTML Website</h3>
          <p>
            A responsive website created using pure <b>HTML & CSS</b>. It
            demonstrates layout design, styling, and basic web structure.
          </p>
        </div>
        <div className="project-card">
          <h3>🎮 Python Game</h3>
          <p>
            A fun and interactive game built with <b>Python</b> using the{" "}
            <b>Pygame library</b>. It includes player controls, scoring, and
            challenges.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
