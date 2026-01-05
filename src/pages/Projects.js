import React from 'react';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projectsData';
import '../styles/Projects.css';

const Projects = () => {
  return (
    <div className="projects-container">
      <div className="projects-content">
        <h1 className="projects-title">My Recent Works</h1>
        <p className="projects-subtitle">
          Here are a few projects I've worked on recently.
        </p>
        
        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;