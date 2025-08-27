import React from "react";
import projects from "../../Data/projects";
import "./Projects.css";

const Projects = () => (
  <section className="projects" id="projects">
    <div className="container">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtitle">Check out some of my recent work</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="github-all-btn-container">
        <a
          href="https://github.com/BolivianProgrammer?tab=repositories"
          className="btn-all-repos"
          target="_blank"
          rel="noopener noreferrer"
        >
          Fijate mis repositorios
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
