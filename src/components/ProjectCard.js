import React from 'react';
import './../styles/Portfolio.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-image-container">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="project-image"
        />
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        
        <p className="project-description">{project.description}</p>
        
        <div className="project-tags">
          {project.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
        
        <div className="project-buttons">
          <a 
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-github"
          >
            <span className="btn-icon">👨‍💻</span> GitHub
          </a>
         
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;