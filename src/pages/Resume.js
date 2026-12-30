import React from 'react';
import '../styles/Resume.css';

const Resume = () => {
  return (
    <div className="resume-container">
      <div className="resume-content">
        <h1 className="resume-title">Resume</h1>
        
        <div className="resume-header">
          <h1>Chandan M</h1>
          <p>Bengaluru | 6363215528 |
            <a  className="mail" href="mailto:chandanchandugowdru@gmail.com" > chandanchandugowdru@gmail.com</a> 
          |<a  className="mail" href="/projects"> Projects</a>
          </p>
          <p><a href="https://github.com/Krishna-arjuna">GitHub</a> |
           <a href="https://www.linkedin.com/in/chandan-chandu-8a085a207/">LinkedIn</a></p>
        </div>

        <section className="resume-section">
          <h2>Work Experience</h2>
          
          

          <div className="experience-item">
            <h3>Python Intern</h3>
            <p className="company">Infosys Springboard • Virtual internship</p>
            <p className="duration">01/09/2025 – 13/12/2025</p>
            <ul className="experience-details">
              <li>Developed intent recognition and response handling for BankBot, a Python and Rasa chatbot for banking FAQs.</li>
              <li>Tested different ways of phrasing customer questions to check that the bot identified the intended request.</li>
            </ul>
          </div>
        </section>

        <section className="resume-section">
          <h2>Education</h2>
          <div className="education-item">
            <h3>Bachelor of Engineering in Electronics and Communication</h3>
            <p className="institution">Rajarajeswari College of Engineering • Bengaluru</p>
            <p className="duration">2022 – 2026</p>

          </div>
        </section>

        <section className="resume-section">
          <h2>Technical Skills</h2>
          <div className="skills-categories">
            <div className="category">
              <h4>Programming Languages</h4>
              <p>Python, JavaScript, SQL, Java</p>
            </div>
            <div className="category">
              <h4>Frameworks & Libraries</h4>
              <p>FastAPI, Node.js, Express.js, React.js, LangChain, Rasa</p>
            </div>
            <div className="category">
              <h4>Databases</h4>
              <p>MySQL, MongoDB, ChromaDB</p>
            </div>
            <div className="category">
              <h4>Tools & Platforms</h4>
              <p>Git, GitHub, Postman, Docker, Ollama</p>
            </div>
          </div>
        </section>

        <div className="download-resume">
          <a href="https://drive.google.com/file/d/1XPOYuVpHXaGcYBpYAypq6362mjYbQyYW/view?usp=drive_link" className="download-btn" download>
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resume;
