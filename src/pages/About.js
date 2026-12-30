import React from 'react';
import '../styles/About.css';

const About = () => {
  const skills = ['Python', 'FastAPI', 'Node.js', 'Express.js', 'JavaScript', 'SQL', 'MongoDB', 'React.js', 'Java', 'LangChain', 'ChromaDB', 'Rasa'];
  const tools = ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Ollama'];

  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">About Chandan</h1>
        
        <section className="about-section">
          <h2>About Me</h2>
          <p>
            I’m Chandan M, a 2026 Electronics and Communication Engineering graduate based in Bengaluru.
          </p>
          <p>
           During my Infosys Springboard internship, I worked on BankBot, a banking chatbot built with Python and Rasa. I tested whether different ways of asking the same question led to the right response. In my college Q&A project, I explored a different approach using FastAPI, ChromaDB and a local language model.
          </p>
          <p>
            Outside of coding, I love engaging in activities that keep me creative and inspired:
          </p>
          <ul className="hobbies-list">
            <li>Playing Games 🎮</li>
            <li>Writing my thoughts 💭</li>
            <li>listening to music and watching movies🎥</li>
          </ul>
          <blockquote className="quote">
            "Strive to build things that make a difference!"
          </blockquote>
        </section>

        <section className="skills-section">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="tools-section">
          <h2>Tools I Use</h2>
          <div className="tools-grid">
            {tools.map((tool, index) => (
              <div key={index} className="tool-item">
                {tool}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
